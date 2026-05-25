import { useState } from 'react'
import { Button, Slider, Select, Steps } from 'antd'
import { setLocale, t } from '@/utils/i18n'

interface OnboardingProps {
  onComplete: () => void
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [current, setCurrent] = useState(0)
  const [opacity, setOpacity] = useState(0.92)
  const [locale, setLocaleState] = useState<'zh-CN' | 'en-US'>('zh-CN')

  const handleFinish = () => {
    setLocale(locale)
    localStorage.setItem('tft-onboarded', 'true')
    localStorage.setItem('tft-opacity', String(opacity))
    onComplete()
  }

  const steps = [
    {
      title: t('onboarding.step1'),
      content: (
        <div style={{ padding: '20px 0' }}>
          <p style={{ color: '#a0aec0', marginBottom: 16 }}>{t('settings.dataSource')}</p>
          <Select
            defaultValue="auto"
            style={{ width: '100%' }}
            options={[
              { label: t('settings.dataSource.auto'), value: 'auto' },
              { label: t('settings.dataSource.metatft'), value: 'metatft' },
              { label: t('settings.dataSource.tactics'), value: 'tactics' },
            ]}
          />
        </div>
      ),
    },
    {
      title: t('onboarding.step2'),
      content: (
        <div style={{ padding: '20px 0' }}>
          <p style={{ color: '#a0aec0', marginBottom: 16 }}>{t('settings.opacity')}</p>
          <Slider
            min={0.3}
            max={1}
            step={0.05}
            value={opacity}
            onChange={setOpacity}
            tooltip={{ formatter: (v) => `${Math.round((v ?? 0.92) * 100)}%` }}
          />
        </div>
      ),
    },
    {
      title: t('onboarding.step3'),
      content: (
        <div style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ padding: '12px', background: 'rgba(66,153,225,0.1)', borderRadius: 8 }}>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>F2</div>
            <div style={{ color: '#a0aec0', fontSize: 13 }}>{t('onboarding.f2Hint')}</div>
          </div>
          <div style={{ padding: '12px', background: 'rgba(66,153,225,0.1)', borderRadius: 8 }}>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>Double Click</div>
            <div style={{ color: '#a0aec0', fontSize: 13 }}>{t('onboarding.doubleClickHint')}</div>
          </div>
        </div>
      ),
    },
    {
      title: t('onboarding.step4'),
      content: (
        <div style={{ padding: '20px 0' }}>
          <p style={{ color: '#a0aec0', marginBottom: 16 }}>Language / 语言</p>
          <Select
            value={locale}
            onChange={setLocaleState}
            style={{ width: '100%' }}
            options={[
              { label: '中文', value: 'zh-CN' },
              { label: 'English', value: 'en-US' },
            ]}
          />
        </div>
      ),
    },
    {
      title: t('onboarding.step5'),
      content: (
        <div style={{ padding: '20px 0', textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎮</div>
          <h3 style={{ marginBottom: 8 }}>{t('onboarding.welcome')}</h3>
          <p style={{ color: '#a0aec0' }}>{t('floating.screenshot')}</p>
        </div>
      ),
    },
  ]

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
    }}>
      <div style={{
        width: 480,
        background: '#1a1a2e',
        borderRadius: 12,
        padding: '32px',
        border: '1px solid rgba(255,255,255,0.1)',
      }}>
        <Steps
          current={current}
          items={steps.map((s) => ({ title: s.title }))}
          size="small"
          style={{ marginBottom: 24 }}
        />

        <div style={{ minHeight: 160 }}>
          {steps[current].content}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
          {current > 0 ? (
            <Button onClick={() => setCurrent(current - 1)}>{t('onboarding.skip')}</Button>
          ) : (
            <div />
          )}
          {current < steps.length - 1 ? (
            <Button type="primary" onClick={() => setCurrent(current + 1)}>{t('onboarding.next')}</Button>
          ) : (
            <Button type="primary" onClick={handleFinish}>{t('onboarding.finish')}</Button>
          )}
        </div>
      </div>
    </div>
  )
}
