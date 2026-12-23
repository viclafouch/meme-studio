import React from 'react'
import { faRotateLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { css } from '@styled-system/css'
import { useDraggable } from '@viclafouch/meme-studio-utilities/hooks'
import type { TextBox } from '@viclafouch/meme-studio-utilities/schemas'
import { DraggableBox, ResizeBox, RotateBox } from './draggable.styles'

export type DraggableProps = {
  item: TextBox
  updateItem: (
    itemId: string,
    itemValues: Partial<TextBox['properties']>
  ) => void
  canvasHeight: number
  canvasWidth: number
  isSelected: boolean
  onClick: (item: TextBox) => void
}

const Draggable = ({
  canvasHeight,
  canvasWidth,
  item,
  updateItem,
  isSelected,
  onClick
}: DraggableProps) => {
  const { rootProps, resizerProps, resizersPropsBySide, rotateProps } =
    useDraggable({ item, updateItem, canvasHeight, canvasWidth })

  return (
    <DraggableBox
      {...rootProps}
      aria-selected={isSelected}
      onClick={() => {
        return onClick(item)
      }}
    >
      {Object.entries(resizersPropsBySide).map(([side, sideResizerProps]) => {
        return <ResizeBox key={side} {...resizerProps} {...sideResizerProps} />
      })}
      <RotateBox {...rotateProps}>
        <FontAwesomeIcon
          className={css({ boxSize: '11px' })}
          icon={faRotateLeft}
        />
      </RotateBox>
    </DraggableBox>
  )
}

const MemoizedDraggable = React.memo(Draggable)

export { MemoizedDraggable as Draggable }
