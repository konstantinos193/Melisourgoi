'use client'

import Image, { ImageProps } from 'next/image'
import { useState } from 'react'

interface SEOImageProps extends Omit<ImageProps, 'onLoad' | 'onError'> {
  fallbackSrc?: string
  critical?: boolean
}

export function SEOImage({ 
  src, 
  alt, 
  fallbackSrc = '/placeholder.jpg', 
  critical = false,
  priority = critical,
  ...props 
}: SEOImageProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="relative overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      <Image
        {...props}
        src={imgSrc}
        alt={alt || ''}
        priority={priority}
        loading={critical ? undefined : 'lazy'}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          if (imgSrc !== fallbackSrc) {
            setImgSrc(fallbackSrc)
          }
        }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  )
}
