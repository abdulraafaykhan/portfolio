import { CAREER } from '@/data';
import { CareerItem } from './item';

export function CareerList() {
  return (
    <div className="flex flex-col">
      {CAREER.map((company) => (
        <CareerItem key={company.company} company={company} />
      ))}
    </div>
  );
}
