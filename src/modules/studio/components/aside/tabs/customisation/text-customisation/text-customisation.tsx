import React from 'react'
import { useTranslations } from 'next-intl'
import { css } from '@styled-system/css'
import { Box } from '@styled-system/jsx'
import {
  ALIGN_VERTICAL,
  FONTS_FAMILY,
  TEXT_ALIGN
} from '@viclafouch/meme-studio-utilities/constants'
import { useGlobalInputsRef } from '@viclafouch/meme-studio-utilities/hooks'
import type { TextBox } from '@viclafouch/meme-studio-utilities/schemas'
import { preventEmptyTextValue } from '@viclafouch/meme-studio-utilities/utils'
import { Fieldset } from './text-customisation.styles'

export type TextCustomisationProps = {
  textbox: TextBox
  index: number
  onUpdateTextProperties: (
    textId: TextBox['id'],
    values: Partial<TextBox['properties']>
  ) => void
}

const TextCustomisation = ({
  textbox,
  index,
  onUpdateTextProperties
}: TextCustomisationProps) => {
  const t = useTranslations()

  const { setRef } = useGlobalInputsRef()

  const handleEditText = (key: keyof TextBox['properties']) => {
    return ({
      target
    }: React.ChangeEvent<
      HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement
    >) => {
      const isCheckbox =
        target instanceof HTMLInputElement && target.type === 'checkbox'

      onUpdateTextProperties(textbox.id, {
        [key]: isCheckbox ? target.checked : target.value
      })
    }
  }

  const { properties } = textbox

  const verticalAligns = {
    top: t('common.top'),
    middle: t('common.center'),
    bottom: t('common.bottom')
  } as const satisfies Record<(typeof ALIGN_VERTICAL)[number], string>

  const horizontalAligns = {
    left: t('common.left'),
    center: t('common.center'),
    right: t('common.right')
  } as const satisfies Record<(typeof TEXT_ALIGN)[number], string>

  return (
    <Box>
      <Box p="0.8125rem 0.875rem 1.4375rem 0.875rem">
        <Fieldset>
          <textarea
            className={css({
              w: 'full',
              fontFamily: 'Arial',
              resize: 'none',
              borderRadius: 'xs',
              padding: '2',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: 'ButtonHighlight'
            })}
            spellCheck="false"
            onChange={handleEditText('value')}
            value={properties.value}
            rows={5}
            aria-label={t('common.text')}
            ref={setRef(textbox.id)}
            placeholder={preventEmptyTextValue(
              properties.value,
              index,
              `${t('common.text')} #`
            )}
          />
        </Fieldset>
        <Fieldset>
          <label htmlFor="font-size">{t('common.fontSize')}</label>
          <input
            type="range"
            id="font-size"
            aria-label={t('common.fontSize')}
            min="1"
            max="100"
            step="1"
            value={properties.fontSize}
            onChange={handleEditText('fontSize')}
          />
        </Fieldset>
        <Fieldset>
          <label htmlFor="box-shadow">{t('common.boxShadow')}</label>
          <input
            type="range"
            id="box-shadow"
            aria-label={t('common.boxShadow')}
            min="1"
            max="100"
            step="1"
            value={properties.boxShadow}
            onChange={handleEditText('boxShadow')}
          />
        </Fieldset>
        <Fieldset>
          <label htmlFor="box-shadow">{t('common.color')}</label>
          <input
            type="color"
            id="color"
            aria-label={t('common.color')}
            value={properties.color}
            onChange={handleEditText('color')}
          />
        </Fieldset>
        <Fieldset>
          <label htmlFor="fontFamily">{t('common.fontFamily')}</label>
          <select
            id="fontFamily"
            value={properties.fontFamily}
            onChange={handleEditText('fontFamily')}
          >
            {FONTS_FAMILY.map((fontName) => {
              return (
                <option key={fontName} value={fontName}>
                  {fontName}
                </option>
              )
            })}
          </select>
        </Fieldset>
        <Fieldset>
          <label htmlFor="alignVertical">{t('common.verticalAlign')}</label>
          <select
            id="alignVertical"
            value={properties.alignVertical}
            onChange={handleEditText('alignVertical')}
          >
            {ALIGN_VERTICAL.map((alignVertical) => {
              return (
                <option key={alignVertical} value={alignVertical}>
                  {verticalAligns[alignVertical]}
                </option>
              )
            })}
          </select>
        </Fieldset>
        <Fieldset>
          <label htmlFor="textAlign">{t('common.horizontalAlignment')}</label>
          <select
            id="textAlign"
            value={properties.textAlign}
            onChange={handleEditText('textAlign')}
          >
            {TEXT_ALIGN.map((textAlign) => {
              return (
                <option key={textAlign} value={textAlign}>
                  {horizontalAligns[textAlign]}
                </option>
              )
            })}
          </select>
        </Fieldset>
        <Fieldset>
          <label htmlFor="isUppercase">{t('common.textInUppercase')}</label>
          <input
            type="checkbox"
            onChange={handleEditText('isUppercase')}
            checked={properties.isUppercase}
            id="isUppercase"
            aria-label={t('common.textInUppercase')}
          />
        </Fieldset>
      </Box>
    </Box>
  )
}

const MemoizedTextCustomisation = React.memo(TextCustomisation)

export { MemoizedTextCustomisation as TextCustomisation }
