import { Omneo } from '@omneo'

export default async function health (this: Omneo): Promise<{ status: number, statusText: string}> {
  const headers = new Headers({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${this.token}`
  })

  const url = this.baseURL.replace('/api/v3', '/api/health')
  const send = this.send
  const { status, statusText } = await send(url, {
    method: 'get',
    headers
  })

  return { status, statusText }
}
