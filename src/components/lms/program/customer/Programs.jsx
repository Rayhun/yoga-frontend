'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import ProgramsLibrary from './ProgramLibrary';
import EnrolledPrograms from './EnrolledPrograms';

const TABS = {
  LIBRARY: 'library',
  MY_PROGRAMS: 'my-programs',
};

const ACTIVE_TAB_PARAM = 'active_tab';

const Programs = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  // The sidebar links deep-link to one of the two tabs with ?active_tab=, so the tab is
  // derived from the URL instead of local state: back/forward and sidebar clicks all work.
  const selectedTab =
    searchParams.get(ACTIVE_TAB_PARAM) === TABS.LIBRARY ? TABS.LIBRARY : TABS.MY_PROGRAMS;

  const handleTabChange = (_, newValue) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(ACTIVE_TAB_PARAM, newValue);
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div>
      {/* Tabs */}
      <Tabs value={selectedTab} onChange={handleTabChange}>
        <Tab value={TABS.MY_PROGRAMS} label="My Programs" />
        <Tab value={TABS.LIBRARY} label="Library" />
      </Tabs>
      <div className="py-5">
        {/* Tabs Content */}
        <div hidden={selectedTab !== TABS.LIBRARY}>
          <ProgramsLibrary />
        </div>
        <div hidden={selectedTab !== TABS.MY_PROGRAMS}>
          <EnrolledPrograms />
        </div>
      </div>
    </div>
  );
};

export default Programs;
