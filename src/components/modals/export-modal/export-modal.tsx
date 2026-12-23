import React from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Button } from '@components/button'
import { LinkButton } from '@components/link-button'
import {
  faArrowCircleDown,
  faClipboard
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useNotifications } from '@shared/hooks/use-notifications'
import { css } from '@styled-system/css'
import { Box, Flex } from '@styled-system/jsx'
import { useClipboard } from '@viclafouch/meme-studio-utilities/hooks'

export type ExportModalProps = {
  canvasBlob: Blob
  height: number
  width: number
}

export const ExportModal = ({
  canvasBlob,
  height,
  width
}: ExportModalProps) => {
  const t = useTranslations()
  const { notifySuccess, notifyError } = useNotifications()

  const revocableImageUrl = React.useMemo(() => {
    return URL.createObjectURL(canvasBlob)
  }, [canvasBlob])

  React.useEffect(() => {
    return () => {
      URL.revokeObjectURL(revocableImageUrl)
    }
  }, [revocableImageUrl])

  const { copy } = useClipboard()

  const copyImage = async () => {
    try {
      await copy(canvasBlob)
      notifySuccess('common.copied')
    } catch (error) {
      notifyError()
    }
  }

  const handleCopy = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    void copyImage()
  }

  return (
    <Box textAlign="center">
      <h2 className={css({ mb: '5', fontSize: '2xl' })}>
        {t('common.preview')}
      </h2>
      <div
        onContextMenu={(event: React.MouseEvent<HTMLDivElement>): void => {
          return event.preventDefault()
        }}
      >
        <Image
          src={revocableImageUrl}
          className={css({
            maxW: '600px',
            maxH: '500px',
            w: 'full',
            marginX: 'auto',
            objectFit: 'contain',
            boxShadow:
              '0 1px 4px rgba(0, 0, 0, 0.3), 0 0 40px rgba(0, 0, 0, 0.1) inset'
          })}
          unoptimized
          height={height}
          width={width}
          alt=""
        />
      </div>
      <p className={css({ mt: 5 })}>
        {t('common.fullSize')} {width} x {height}
      </p>
      <Flex
        mx="auto"
        mt="5"
        gap="5"
        justifyContent="center"
        alignItems="center"
        w="full"
        flexDir={{
          mdDown: 'column',
          md: 'row'
        }}
      >
        <LinkButton
          startAdornment={<FontAwesomeIcon icon={faArrowCircleDown} />}
          href={revocableImageUrl}
          download="meme.png"
          rounded
          color="primaryDark"
        >
          {t('common.download')}
        </LinkButton>
        <Button
          startAdornment={<FontAwesomeIcon icon={faClipboard} />}
          rounded
          onClick={handleCopy}
          color="primary"
        >
          {t('common.copy')}
        </Button>
      </Flex>
    </Box>
  )
}
