import React from 'react'
import Image from 'next/image'
import { styled } from '@styled-system/jsx'
import type { Meme } from '@viclafouch/meme-studio-utilities/schemas'
import { getMemeSlug } from '@viclafouch/meme-studio-utilities/utils'
import { MemeLink, MemeTitle } from './memes-list.styles'

export type MemesListProps = {
  memes: Meme[]
  className?: string
  disableHoverShowTitle?: boolean
}

export const MemesList = ({
  memes,
  className = '',
  disableHoverShowTitle = false
}: MemesListProps) => {
  return (
    <styled.ul className={className}>
      {memes.map((meme) => {
        return (
          <li key={meme.id}>
            <MemeLink
              disableHoverShowTitle={disableHoverShowTitle}
              href={`/create/${getMemeSlug(meme)}`}
            >
              <Image
                alt={meme.name}
                width={meme.width}
                height={meme.height}
                loading="lazy"
                unoptimized
                style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                src={meme.imageUrl}
              />
              <MemeTitle>{meme.name}</MemeTitle>
            </MemeLink>
          </li>
        )
      })}
    </styled.ul>
  )
}
