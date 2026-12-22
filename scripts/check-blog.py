"""Check the public HTML and feeds as a crawler with no JavaScript would see them."""
import json
import sys
import xml.etree.ElementTree as ET
from datetime import date
from html.parser import HTMLParser
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import urlopen

origin = sys.argv[1].rstrip("/")
site = "https://hypolabs.co"


def get(path):
    with urlopen(origin + path, timeout=15) as response:
        return response.read()


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.links = []
        self.canonical = []
        self.schemas = {}
        self.json_ld = False
        self.meta = {}
        self.has_feed = False
        self.feed(get(path).decode())
        self.close()
        assert self.has_feed and len(self.canonical) == 1, path
        assert "noindex" not in self.meta.get("robots", ""), path
        print("Checked", path, list(self.schemas))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href", "").startswith("/blog/"):
            self.links.append(a["href"])
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a["href"])
        if tag == "link" and a.get("type") == "application/rss+xml" and a.get("href") == "/blog/feed.xml":
            self.has_feed = True
        if tag == "meta":
            self.meta[a.get("name") or a.get("property")] = a.get("content", "")
        self.json_ld = tag == "script" and a.get("type") == "application/ld+json"

    def handle_endtag(self, tag):
        if tag == "script":
            self.json_ld = False

    def handle_data(self, data):
        if self.json_ld:
            schema = json.loads(data)
            assert schema["@context"] == "https://schema.org"
            self.schemas[schema["@type"]] = schema


assert f"Sitemap: {site}/sitemap.xml" in get("/robots.txt").decode()
home = Page("/")
index = Page("/blog")
posts = index.schemas["Blog"]["blogPost"]
assert len(posts) == len(set(index.links)) == len(index.links)
assert index.links[0] in home.links
assert posts == sorted(posts, key=lambda p: p["datePublished"], reverse=True)
feed = ET.fromstring(get("/blog/feed.xml"))
assert [item.text for item in feed.findall("./channel/item/link")] == [site + p for p in index.links[:20]]
expected = {site + "/", site + "/blog"}

for path, summary in zip(index.links, posts):
    page = Page(path)
    post = page.schemas["BlogPosting"]
    assert page.canonical == [post["url"]] == [summary["url"]], path
    assert post["headline"] == summary["headline"] and post["description"] == page.meta["description"], path
    assert post["author"]["name"] == page.meta["author"], path
    assert date.fromisoformat(post.get("dateModified", post["datePublished"])) >= date.fromisoformat(post["datePublished"])
    assert page.schemas["BreadcrumbList"]["itemListElement"][-1]["name"] == post["headline"], path
    if post["url"] == site + path:
        expected.add(post["url"])
    image = page.meta["og:image"]
    assert image == page.meta["twitter:image"] and image.startswith(site + "/"), path
    assert get(urlsplit(image).path), image

sitemap = ET.fromstring(get("/sitemap.xml"))
assert {node.text for node in sitemap.findall("{*}url/{*}loc")} == expected
try:
    get("/blog/what-survives-a-reset")
except HTTPError as error:
    assert error.code == 404
else:
    raise AssertionError("The local demo is public")
