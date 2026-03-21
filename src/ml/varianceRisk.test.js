import { describe, expect, it, jest } from '@jest/globals'

jest.mock('@tensorflow/tfjs', () => {
  const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length

  const std = (values) => {
    const average = mean(values)
    const variance = values.reduce((sum, value) => sum + (value - average) ** 2, 0) / values.length
    return Math.sqrt(variance)
  }

  return {
    __esModule: true,
    tensor1d: (values) => ({
      values,
      mean: () => ({
        dataSync: () => [mean(values)],
        dispose: () => {},
      }),
      dispose: () => {},
    }),
    moments: (tensor) => ({
      variance: {
        sqrt: () => ({
          dataSync: () => [std(tensor.values)],
          dispose: () => {},
        }),
      },
    }),
  }
})

import { varianceRiskScore } from './varianceRisk.js'

describe('varianceRiskScore', () => {
  it('returns a low score when there is not enough data', () => {
    expect(varianceRiskScore([12, 14])).toEqual({
      score: 0,
      label: 'Low',
      details: { reason: 'Not enough data' },
    })
  })

  it('detects a high-variance window with a trend penalty', () => {
    const result = varianceRiskScore([10, 10, 10, 40, 40, 40], {
      previousWindowValues: [10, 10, 10, 12, 12, 12],
    })

    expect(result).toEqual({
      score: 88,
      label: 'High',
      details: {
        mean: 25,
        std: 15,
        cv: 0.6,
        trendPenalty: 1,
      },
    })
  })
})