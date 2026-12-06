import React, { useMemo, useState } from 'react';
import {
  getTalukasForDistrict,
  getVillagesForTaluka,
  MAHARASHTRA_DISTRICTS,
} from '../data/maharashtraLocations';
import type { Copy } from '../i18n/translations';
import type { Language } from '../types/matrimony';

const OTHER_VILLAGE_SENTINEL = '__OTHER__';

interface MaharashtraLocationSelectorProps {
  lang: Language;
  copy: Copy;
  district: string;
  taluka: string;
  village: string;
  onChange: (next: { district: string; taluka: string; village: string }) => void;
  allowAny?: boolean;
  required?: boolean;
  layout?: 'row' | 'stack';
  idPrefix?: string;
}

export const MaharashtraLocationSelector: React.FC<
  MaharashtraLocationSelectorProps
> = ({
  lang,
  copy,
  district,
  taluka,
  village,
  onChange,
  allowAny = false,
  required = false,
  layout = 'row',
  idPrefix = 'mh-loc',
}) => {
  const [customMode, setCustomMode] = useState(false);

  const sortedDistricts = useMemo(() => {
    return [...MAHARASHTRA_DISTRICTS].sort((a, b) =>
      lang === 'mr' ? a.mr.localeCompare(b.mr, 'mr') : a.en.localeCompare(b.en, 'en')
    );
  }, [lang]);

  const talukas = useMemo(() => {
    if (!district) return [];
    const list = getTalukasForDistrict(district);
    return [...list].sort((a, b) =>
      lang === 'mr' ? a.mr.localeCompare(b.mr, 'mr') : a.en.localeCompare(b.en, 'en')
    );
  }, [district, lang]);

  const villages = useMemo(() => {
    if (!district || !taluka) return [];
    return getVillagesForTaluka(district, taluka);
  }, [district, taluka]);

  const isKnownVillage = useMemo(() => {
    if (!village) return true;
    return villages.some((v) => v.en.toLowerCase() === village.toLowerCase());
  }, [villages, village]);

  const showCustomInput =
    !allowAny && Boolean(taluka) && (customMode || (Boolean(village) && !isKnownVillage));

  const selectValueVillage = showCustomInput ? OTHER_VILLAGE_SENTINEL : village;

  const gridClass =
    layout === 'stack'
      ? 'space-y-2.5'
      : 'grid grid-cols-1 sm:grid-cols-3 gap-3';

  const inputBase =
    'w-full px-2.5 py-2 text-xs sm:text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239] disabled:bg-[#F3EFE8] disabled:text-[#8E857B] disabled:cursor-not-allowed cursor-pointer';

  return (
    <div className="space-y-2.5">
      <div className={gridClass}>
        {/* 1. District (जिल्हा) */}
        <div className="space-y-1">
          <label
            htmlFor={`${idPrefix}-district`}
            className="block text-xs font-semibold text-[#3D3731]"
          >
            {copy.districtLabel}
          </label>
          <select
            id={`${idPrefix}-district`}
            required={required}
            value={district}
            onChange={(e) => {
              const nextDistrict = e.target.value;
              setCustomMode(false);
              onChange({ district: nextDistrict, taluka: '', village: '' });
            }}
            className={inputBase}
          >
            <option value="">
              {allowAny ? copy.anyOption : copy.selectDistrictPlaceholder}
            </option>
            {sortedDistricts.map((d) => (
              <option key={d.en} value={d.en}>
                {lang === 'mr' ? d.mr : d.en}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Taluka (तालुका) */}
        <div className="space-y-1">
          <label
            htmlFor={`${idPrefix}-taluka`}
            className="block text-xs font-semibold text-[#3D3731]"
          >
            {copy.talukaLabel}
          </label>
          <select
            id={`${idPrefix}-taluka`}
            required={required && Boolean(district)}
            disabled={!district}
            value={taluka}
            onChange={(e) => {
              const nextTaluka = e.target.value;
              setCustomMode(false);
              onChange({ district, taluka: nextTaluka, village: '' });
            }}
            className={inputBase}
          >
            <option value="">
              {!district
                ? copy.selectTalukaDisabledPlaceholder
                : allowAny
                  ? copy.anyOption
                  : copy.selectTalukaPlaceholder}
            </option>
            {talukas.map((t) => (
              <option key={t.en} value={t.en}>
                {lang === 'mr' ? t.mr : t.en}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Village (गाव) */}
        <div className="space-y-1">
          <label
            htmlFor={`${idPrefix}-village`}
            className="block text-xs font-semibold text-[#3D3731]"
          >
            {copy.villageLabel}
          </label>
          <select
            id={`${idPrefix}-village`}
            required={required && Boolean(taluka) && !showCustomInput}
            disabled={!district || !taluka}
            value={selectValueVillage}
            onChange={(e) => {
              const val = e.target.value;
              if (val === OTHER_VILLAGE_SENTINEL) {
                setCustomMode(true);
                onChange({ district, taluka, village: '' });
              } else {
                setCustomMode(false);
                onChange({ district, taluka, village: val });
              }
            }}
            className={inputBase}
          >
            <option value="">
              {!taluka
                ? copy.selectVillageDisabledPlaceholder
                : allowAny
                  ? copy.anyOption
                  : copy.selectVillagePlaceholder}
            </option>
            {villages.map((v) => (
              <option key={v.en} value={v.en}>
                {lang === 'mr' ? v.mr : v.en}
              </option>
            ))}
            {!allowAny && taluka && (
              <option value={OTHER_VILLAGE_SENTINEL}>
                {copy.otherVillageOption}
              </option>
            )}
          </select>
        </div>
      </div>

      {showCustomInput && (
        <div>
          <input
            type="text"
            required={required}
            value={village}
            onChange={(e) =>
              onChange({ district, taluka, village: e.target.value })
            }
            placeholder={copy.customVillagePlaceholder}
            aria-label={copy.villageLabel}
            className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#9F1239]/50 rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
          />
        </div>
      )}
    </div>
  );
};
