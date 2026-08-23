import { CareerItem } from '@/components/career/item'
import { useTranslations } from 'next-intl'
import { GraduationCapIcon } from 'lucide-react'
import { type CareerProps } from '@/types'

export function Education() {
  const t = useTranslations('education')
  const institutions: CareerProps[] = t.raw('institutions')

  return (
    <>
      <h2 className='dark:text-neutral-100 text-neutral-800 flex gap-x-4 items-center text-3xl font-bold text-balance'>
        <GraduationCapIcon className='size-6 animate-pulse stroke-[1.5]' />
        {t('title')}
      </h2>

      <ol className='relative border-s dark:border-neutral-600 border-neutral-400 ml-[11.5px] flex flex-col gap-y-8'>
        {institutions.map((item, index) => (
          <li key={index} className='ms-[30px]'>
            <CareerItem {...item} viewMoreLabel={t('viewMore')} />
          </li>
        ))}
      </ol>
    </>
  )
}
