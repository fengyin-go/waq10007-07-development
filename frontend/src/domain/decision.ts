import type { EntryRow } from '@/data/types'

export const MODULE = 'decision'
export const ENTITY = '编委决议'
export const NAME = '编委决议'
export const OPERATION_TERM = "签发决议"
export const FIELDS = ["决议编号", "决议结论", "决议日期", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["决议编号", "决议结论", "决议日期"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"签发决议": "已核准", "送外审": "待审读", "退稿处理": "已撤回"}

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
