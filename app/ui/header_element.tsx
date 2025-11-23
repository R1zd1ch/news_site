import Image from 'next/image'
import Link from 'next/link'

export default function HeaderBlock() {
	return (
		<div className='grid grid-flow-col bg-violet-950 border-b-2 border-violet-800 shadow-lg'>
			<div>
				<Link
					className='flex flex-row items-center hover:opacity-80 transition-opacity'
					href='/'
				>
					<div className='justify-start ps-6 px-2 py-4'>
						<Image
							className='rounded-full ring-2 ring-violet-600'
							width={40}
							height={40}
							alt='Site icon'
							src='https://i.pinimg.com/736x/3a/7b/75/3a7b756acdefbada29dccd7aefc26d84.jpg'
						/>
					</div>
					<div className='justify-start'>
						<h1 className='text-4xl font-black text-left px-2 py-3 text-violet-300 font-serif'>
							NEWS SITE
						</h1>
						<p className='text-xs text-violet-400 px-2 -mt-2'>
							Новостной портал
						</p>
					</div>
				</Link>
			</div>
		</div>
	)
}
