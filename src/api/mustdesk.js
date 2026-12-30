import request from '@/utils/request'

export function summary () {
  return request({
    url: '/mustdesk/summary',
    method: 'get',
  })
}
