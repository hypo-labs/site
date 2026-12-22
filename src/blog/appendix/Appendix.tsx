import type { Author } from '../post'
import Collection from './collection.mdx'
import './appendix.css'

export function Appendix({ author }: { author: Author }) {
  return (
    <div className="collection" id="specimens">
      <Collection author={author} />
    </div>
  )
}
