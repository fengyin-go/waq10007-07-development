import type { EntryRow } from '@/data/types'

export const MODULE = 'peerreview'
export const ENTITY = '同行评审'
export const NAME = '同行评审'
export const OPERATION_TERM = "录入评审"
export const FIELDS = ["评审编号", "评审意见", "评审结论", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["评审编号", "评审意见", "评审结论"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"录入评审": "已核准", "送外审": "待审读", "退稿处理": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function domainSnapshot(rows: EntryRow[]) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}状态记录`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length]),
    ),
  }
}
