import { Section } from '@/components/ui/section'
import { Education } from '@/components/education'

export default function EducationPage() {
  return (
    <div className='flex flex-col flex-1'>
      <Section id='education' className='pb-24'>
        <Education />
      </Section>
    </div>
  )
}
