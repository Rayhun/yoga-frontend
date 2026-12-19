import { Suspense } from 'react';
import Programs from '@/components/lms/program/customer/Programs';
import Spinner from '@/components/common/loader/Spinner';

export const metadata = {
  title: 'LMS Programs',
};

const Page = () => {
  return (
    <div>
      <Suspense fallback={<div className="flex justify-center py-16"><Spinner /></div>}>
        <Programs />
      </Suspense>
    </div>
  );
};

export default Page;
