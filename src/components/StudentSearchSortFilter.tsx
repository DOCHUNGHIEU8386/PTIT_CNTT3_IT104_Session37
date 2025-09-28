import React from "react";

interface Props {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  sortOption: string;
  setSortOption: (value: string) => void;
}

const StudentSearchSortFilter: React.FC<Props> = ({
  searchTerm,
  setSearchTerm,
  sortOption,
  setSortOption,
}) => {
  return (
    <div className="student-search-sort">
      {/* Ô tìm kiếm */}
      <input
        type="text"
        placeholder="Tìm kiếm sinh viên..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Chọn sắp xếp */}
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="sort-select"
      >
        <option value="name-asc">Tên (A → Z)</option>
        <option value="name-desc">Tên (Z → A)</option>
        <option value="age-asc">Tuổi tăng dần</option>
        <option value="age-desc">Tuổi giảm dần</option>
      </select>
    </div>
  );
};

export default StudentSearchSortFilter;
