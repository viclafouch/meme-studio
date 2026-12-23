'use client'

import React from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Draggable } from '@studio/components/draggable'
import { css } from '@styled-system/css'
import { Box } from '@styled-system/jsx'
import {
  useCanvasDimensions,
  useDrawing,
  useItemIdSelected,
  useMeme,
  useTextboxes,
  useTopBlock
} from '@viclafouch/meme-studio-utilities/hooks'
import type { TextBox } from '@viclafouch/meme-studio-utilities/schemas'
import { Wrapper } from './canvas.styles'

export const Canvas = () => {
  const t = useTranslations()
  const meme = useMeme()
  // oxlint-disable-next-line typescript/no-non-null-assertion -- useDrawing types its refs as never null
  const canvasElRef = React.useRef<HTMLCanvasElement>(null!)
  const { textboxes, updateTextbox } = useTextboxes()
  // oxlint-disable-next-line typescript/no-non-null-assertion -- useDrawing types its refs as never null
  const containerRef = React.useRef<HTMLDivElement>(null!)
  const { canvasDimensions, calculByAspectRatio } = useCanvasDimensions()
  const topBlock = useTopBlock()
  const { itemIdSelected, setItemIdSelected } = useItemIdSelected()

  useDrawing({
    canvasElRef,
    containerRef
  })

  const handleDraggableClick = React.useCallback(
    (item: TextBox) => {
      setItemIdSelected(item.id, true)
    },
    [setItemIdSelected]
  )

  if (!meme) {
    return null
  }

  const topBlockHeight = calculByAspectRatio(topBlock.baseHeight)

  return (
    <Wrapper ref={containerRef}>
      <Box
        zIndex={2}
        position="relative"
        shadow="0 1px 4px rgb(0 0 0 / 30%), 0 0 40px rgb(0 0 0 / 10%) inset"
        style={{ width: canvasDimensions.width }}
      >
        {topBlock.isVisible ? (
          <Box
            bg="white"
            position="absolute"
            left="0"
            right="0"
            top="0"
            w="full"
            zIndex={-1}
            style={{ height: topBlockHeight }}
          />
        ) : null}
        <Image
          src={meme.imageUrl}
          priority
          unoptimized
          alt={meme.name}
          className={css({
            zIndex: -1,
            objectFit: 'cover',
            position: 'absolute',
            left: 0,
            right: 0
          })}
          style={{
            top: topBlock.isVisible ? topBlockHeight : 0,
            height: 'auto'
          }}
          width={canvasDimensions.width}
          height={canvasDimensions.height}
        />
        {canvasDimensions.height
          ? textboxes.map((textbox) => {
              return (
                <Draggable
                  key={textbox.id}
                  item={textbox}
                  canvasHeight={canvasDimensions.height}
                  canvasWidth={canvasDimensions.width}
                  updateItem={updateTextbox}
                  onClick={handleDraggableClick}
                  isSelected={itemIdSelected === textbox.id}
                />
              )
            })
          : null}
        <canvas
          className={css({ position: 'relative', zIndex: '-1' })}
          ref={canvasElRef}
          aria-label={t('common.preview')}
          width={canvasDimensions.width}
          height={canvasDimensions.height}
        />
      </Box>
    </Wrapper>
  )
}
