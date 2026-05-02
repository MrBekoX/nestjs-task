'use client';

import { CharacterGender, CharacterStatus } from '@/generated/graphql';
import { ChangeEvent } from 'react';

export type FiltersValue = {
  search: string;
  status: CharacterStatus | '';
  gender: CharacterGender | '';
};

type Props = {
  value: FiltersValue;
  onChange: (next: Partial<FiltersValue>) => void;
  onClear: () => void;
};

export function Filters({ value, onChange, onClear }: Props) {
  const handleSearch = (e: ChangeEvent<HTMLInputElement>) =>
    onChange({ search: e.target.value });

  const handleStatus = (e: ChangeEvent<HTMLSelectElement>) =>
    onChange({ status: e.target.value as FiltersValue['status'] });

  const handleGender = (e: ChangeEvent<HTMLSelectElement>) =>
    onChange({ gender: e.target.value as FiltersValue['gender'] });

  const hasActive = value.search || value.status || value.gender;

  return (
    <div className="toolbar">
      <input
        type="text"
        className="input"
        placeholder="Search by name or description…"
        value={value.search}
        onChange={handleSearch}
        aria-label="Search characters"
      />
      <select
        className="select"
        value={value.status}
        onChange={handleStatus}
        aria-label="Filter by status"
      >
        <option value="">All statuses</option>
        <option value={CharacterStatus.Alive}>Alive</option>
        <option value={CharacterStatus.Dead}>Dead</option>
        <option value={CharacterStatus.Unknown}>Unknown</option>
      </select>
      <select
        className="select"
        value={value.gender}
        onChange={handleGender}
        aria-label="Filter by gender"
      >
        <option value="">All genders</option>
        <option value={CharacterGender.Male}>Male</option>
        <option value={CharacterGender.Female}>Female</option>
        <option value={CharacterGender.Unknown}>Unknown</option>
      </select>
      <button
        type="button"
        className="btn-clear"
        onClick={onClear}
        disabled={!hasActive}
        aria-label="Clear filters"
      >
        Clear
      </button>
    </div>
  );
}
