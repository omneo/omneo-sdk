export type OmneoConfig = {}

export type OmneoClassOptions = {
  config?: OmneoConfig
  tenant: string
  token: string
  baseURL?: string
  fetch?: typeof fetch
}

export type IDClassOptions = {
  tenant: string
  config?: { [key: string]: any }
  omneoAPIToken?: string
  IDToken?: string
  IDTokenExpiry?: number
  fetch?: typeof fetch
}

export type RequestParams = {[key: string]: any}
export type RequestBody = {[key: string]: any}
export type OmneoRequest = {
  method: string
  endpoint: string
  params?: RequestParams
  body?: RequestBody,
  headers?: {[key: string]: string}
}

export type DelegationData = {
  type: string
  url: string
  enabled: boolean
}
