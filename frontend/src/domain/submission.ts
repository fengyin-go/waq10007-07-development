import type { EntryRow } from '@/data/types'

export const MODULE = 'submission'
export const ENTITY = '投稿登记'
export const NAME = '投稿登记'
export const OPERATION_TERM = "登记投稿"
export const FIELDS = ["稿件标题", "投稿编号", "通讯作者", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["稿件标题", "投稿编号", "通讯作者"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"登记投稿": "已核准", "送外审": "待审读", "退稿处理": "已撤回"}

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
