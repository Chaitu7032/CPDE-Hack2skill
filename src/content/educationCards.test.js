import { describe, expect, it } from '@jest/globals'
import { educationCards, getEducationCardForDay } from './educationCards.js'

describe('getEducationCardForDay', () => {
  it('returns the matching card for the supplied day number', () => {
    expect(getEducationCardForDay(0)).toEqual(educationCards[0])
    expect(getEducationCardForDay(6)).toEqual(educationCards[1])
  })
})