import * as submission from './submission'
import * as peerreview from './peerreview'
import * as reviewer from './reviewer'
import * as revision from './revision'
import * as decision from './decision'
import * as copyedit from './copyedit'
import * as typesetting from './typesetting'
import * as cover from './cover'
import * as issn from './issn'
import * as issueplan from './issueplan'
import * as pagebudget from './pagebudget'
import * as ethics from './ethics'
import * as plagiarism from './plagiarism'
import * as authorcomm from './authorcomm'
import * as subscribe from './subscribe'
import * as printorder from './printorder'
import * as digital from './digital'
import * as indexing from './indexing'

const DOMAINS = {
  submission,
  peerreview,
  reviewer,
  revision,
  decision,
  copyedit,
  typesetting,
  cover,
  issn,
  issueplan,
  pagebudget,
  ethics,
  plagiarism,
  authorcomm,
  subscribe,
  printorder,
  digital,
  indexing,
}

export function domainFor(key: string) {
  const domain = DOMAINS[key as keyof typeof DOMAINS]
  if (!domain) throw new Error(`没有登记名为 ${key} 的本地领域模块`)
  return domain
}
