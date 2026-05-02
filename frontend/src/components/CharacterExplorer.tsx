'use client';

import { useMemo } from 'react';
import { parseAsString, parseAsStringEnum, useQueryStates } from 'nuqs';

import {
  CharacterFilterInput,
  CharacterGender,
  CharacterStatus,
  useCharactersQuery,
} from '@/generated/graphql';
import { CharacterCard } from '@/components/CharacterCard';
import { Filters, FiltersValue } from '@/components/Filters';

const STATUS_VALUES = Object.values(CharacterStatus);
const GENDER_VALUES = Object.values(CharacterGender);

export function CharacterExplorer() {
  const [params, setParams] = useQueryStates(
    {
      search: parseAsString.withDefault(''),
      status: parseAsStringEnum<CharacterStatus>(STATUS_VALUES).withDefault(
        '' as CharacterStatus,
      ),
      gender: parseAsStringEnum<CharacterGender>(GENDER_VALUES).withDefault(
        '' as CharacterGender,
      ),
    },
    {
      history: 'replace',
      clearOnDefault: true,
    },
  );

  const filterInput: CharacterFilterInput | undefined = useMemo(() => {
    const f: CharacterFilterInput = {};
    if (params.search.trim()) f.search = params.search.trim();
    if (params.status) f.status = params.status;
    if (params.gender) f.gender = params.gender;
    return Object.keys(f).length === 0 ? undefined : f;
  }, [params.search, params.status, params.gender]);

  const { data, isLoading, isError, error, isFetching } = useCharactersQuery(
    { filter: filterInput },
    {
      placeholderData: (prev) => prev,
    },
  );

  const filtersValue: FiltersValue = {
    search: params.search,
    status: (params.status as FiltersValue['status']) ?? '',
    gender: (params.gender as FiltersValue['gender']) ?? '',
  };

  const handleChange = (next: Partial<FiltersValue>) => {
    setParams({
      ...(next.search !== undefined ? { search: next.search } : {}),
      ...(next.status !== undefined
        ? { status: (next.status || null) as CharacterStatus | null }
        : {}),
      ...(next.gender !== undefined
        ? { gender: (next.gender || null) as CharacterGender | null }
        : {}),
    });
  };

  const handleClear = () => {
    setParams({ search: null, status: null, gender: null });
  };

  const characters = data?.characters ?? [];

  return (
    <>
      <Filters
        value={filtersValue}
        onChange={handleChange}
        onClear={handleClear}
      />

      <div className="meta">
        <span>
          {isLoading
            ? 'Loading characters…'
            : `${characters.length} character${characters.length === 1 ? '' : 's'}`}
        </span>
        {isFetching && !isLoading ? <span>Refreshing…</span> : null}
      </div>

      {isLoading ? (
        <div className="skeleton-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton" />
          ))}
        </div>
      ) : isError ? (
        <div className="state error">
          Could not load characters: {(error as Error)?.message ?? 'Unknown error'}
        </div>
      ) : characters.length === 0 ? (
        <div className="state">No characters match your filters.</div>
      ) : (
        <div className="grid">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </>
  );
}
