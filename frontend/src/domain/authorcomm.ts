import type { EntryRow } from '@/data/types'

export const MODULE = 'authorcomm'
export const ENTITY = '作者通讯'
export const NAME = '作者通讯'
export const OPERATION_TERM = "发送通讯"
export const FIELDS = ["通讯编号", "通讯主题", "发送日期", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["通讯编号", "通讯主题", "发送日期"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"发送通讯": "已核准", "送交审读": "待审读", "申请撤回": "已撤回"}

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
