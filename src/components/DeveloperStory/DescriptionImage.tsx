'use client';

import { Dialog } from '@headlessui/react';
import React, { useRef, useState } from 'react';

export default function DescriptionImage({
	src,
	alt,
	title,
}: React.ImgHTMLAttributes<HTMLImageElement>) {
	const [open, setOpen] = useState(false);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const close = () => {
		setOpen(false);
		requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
	};
	if (!src) return null;

	return (
		<>
			<button
				type='button'
				ref={triggerRef}
				className='block max-w-full cursor-zoom-in rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400'
				aria-label={`Enlarge ${alt || 'project image'}`}
				onClick={(event) => {
					event.preventDefault();
					event.stopPropagation();
					setOpen(true);
				}}
			>
				{/* Native images support the external screenshot URLs in Markdown. */}
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src={src} alt={alt || ''} title={title} loading='lazy' />
			</button>
			<Dialog open={open} onClose={close} className='fixed inset-0 z-[300]'>
				<div className='fixed inset-0 bg-black/90' aria-hidden='true' />
				<div className='fixed inset-0 flex items-center justify-center overflow-y-auto p-4 sm:p-8'>
					<Dialog.Panel className='relative max-w-[96vw]'>
						<Dialog.Title className='sr-only'>{alt || 'Project image preview'}</Dialog.Title>
						<button
							type='button'
							onClick={close}
							aria-label='Close image preview'
							className='absolute right-2 top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/80 text-3xl text-white hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'
						>
							<span aria-hidden='true'>×</span>
						</button>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src={src} alt={alt || 'Project image'} className='block max-h-[90vh] max-w-full object-contain' />
					</Dialog.Panel>
				</div>
			</Dialog>
		</>
	);
}
