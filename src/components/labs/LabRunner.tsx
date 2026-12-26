'use client';

import { useCallback } from 'react';

import { useAppActions } from '@/components/shell/AppProvider';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { LABS, type LabId } from '@/content/labs';

import { Ec2Lab } from './Ec2Lab';
import { IamLab } from './IamLab';
import { S3Lab } from './S3Lab';

export function LabRunner({ labId }: { labId: LabId }) {
  const { store, awardXp } = useAppActions();
  const meta = LABS.find((l) => l.id === labId);

  const handleComplete = useCallback(() => {
    store.update((s) => ({ ...s, labs: { ...s.labs, [labId]: 1 } }));
    awardXp(`lab-${labId}`, 40, 'laboratório concluído');
  }, [awardXp, labId, store]);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Mapa', href: '/' },
          { label: 'Labs', href: '/labs' },
          { label: meta?.pageTitle ?? labId.toUpperCase() },
        ]}
      />
      <h1>{meta?.pageTitle ?? labId.toUpperCase()}</h1>
      {labId === 'ec2' ? (
        <Ec2Lab onComplete={handleComplete} />
      ) : labId === 's3' ? (
        <S3Lab onComplete={handleComplete} />
      ) : (
        <IamLab onComplete={handleComplete} />
      )}
    </>
  );
}
