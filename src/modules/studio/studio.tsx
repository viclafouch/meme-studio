import React from 'react'
import { ExportButton } from '@components/export-button'
import { Header } from '@components/header/header'
import { LocaleSelector } from '@components/locale-selector'
import { EditorProvider } from '@stores/editor/editor.provider'
import { StudioBody } from '@studio/components/studio-body'
import { Box } from '@styled-system/jsx'
import type { Meme, TextBox } from '@viclafouch/meme-studio-utilities/schemas'

export type StudioPageProps = {
  meme?: Meme | null
  textboxes?: TextBox[]
}

const defaultTextboxes: TextBox[] = []

export const StudioPage = ({
  meme = null,
  textboxes = defaultTextboxes
}: StudioPageProps) => {
  return (
    <Box h="100dvh" w="full" display="flex" flexDir="column" id="studio">
      <EditorProvider textBoxes={textboxes} meme={meme}>
        <Header
          actions={
            <>
              <LocaleSelector />
              <ExportButton />
            </>
          }
        />
        <StudioBody />
      </EditorProvider>
    </Box>
  )
}
