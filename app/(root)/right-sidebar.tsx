import Searchbar from '@/components/search'
import UserCardListSkeleton from '@/components/skeletons/user-card-list'
import { Button } from '@/components/ui/button'
import { sidebarLinks } from '@/constants'
import Link from 'next/link'
import { Suspense } from 'react'
import SuggestedAccounts from './suggested-accounts'

export default function RightSidebar() {
	return (
		<aside className='sticky right-0 top-0 h-screen w-full max-w-sm border-l border-l-neutral-700 bg-neutral-800 px-6 py-10 hidden lg:flex lg:flex-col xl:max-w-md'>
			<Searchbar placeholder='Search users...' />

			<div className='h-full mt-8 mb-4 grow overflow-y-auto custom-scrollbar bg-neutral-800'>
				<div className='flex items-center justify-between sticky top-0 bg-neutral-800 py-2'>
					<h2 className='text-xl font-semibold'>Suggested Accounts</h2>
					<Button
						asChild
						variant='link'
						className='text-neutral-200'
					>
						<Link href='/suggested'>See all</Link>
					</Button>
				</div>

				<Suspense fallback={<UserCardListSkeleton />}>
					<SuggestedAccounts />
				</Suspense>
			</div>

			<footer className='mt-auto text-center'>
				<p className='text-neutral-400'>
					&copy; {new Date().getFullYear()} Snapgram
				</p>

				<ul className='flex flex-wrap justify-center text-sm text-neutral-400 mt-2'>
					{sidebarLinks.map((link, index) => (
						<li key={link.path}>
							<Link
								href={link.path}
								className='hover:underline hover:text-neutral-500'
							>
								{link.title}
							</Link>
							{index !== sidebarLinks.length - 1 && (
								<span className='mx-1'>&bull;</span>
							)}
						</li>
					))}
				</ul>

				<p className='text-sm mt-4 text-neutral-400'>
					Developed by{' '}
					<a
						href='https://boristenkes.com'
						target='_blank'
						className='underline hover:text-neutral-500'
					>
						Boris Tenkes
					</a>
				</p>
			</footer>
		</aside>
	)
}
