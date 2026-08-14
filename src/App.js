import './App.css';
import { useReducer, useMemo, useRef, useEffect, useState } from 'react';

export const initialAttendances = [
  {
    id: 1,
    name: "Đỗ Anh Quân",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "PRESENT",
  },
  {
    id: 2,
    name: "Trần Ngọc Tùng",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "PRESENT",
  },
  {
    id: 3,
    name: "Nguyễn Minh Anh",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "PRESENT",
  },
  {
    id: 4,
    name: "Lê Hoàng Nam",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "ABSENT",
  },
  {
    id: 5,
    name: "Phạm Khánh Huyền",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "PRESENT",
  },
  {
    id: 6,
    name: "Vũ Phương Linh",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "PRESENT",
  },
  {
    id: 7,
    name: "Hoàng Gia Bảo",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "ABSENT",
  },
  {
    id: 8,
    name: "Đặng Tiến Dũng",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "PRESENT",
  },
  {
    id: 9,
    name: "Bùi Thị Mai",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "PRESENT",
  },
  {
    id: 10,
    name: "Ngô Quang Huy",
    classId: "SE2601",
    date: "2026-08-14T00:00:00.000Z",
    status: "ABSENT",
  },
];

function attendanceReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_STATUS':
      return state.map(item =>
        item.id === action.id
          ? { ...item, status: item.status === 'PRESENT' ? 'ABSENT' : 'PRESENT' }
          : item
      );
    case 'DELETE_RECORD':
      return state.filter(item => item.id !== action.id);
    case 'SET_STATE':
      return action.payload;
    default:
      return state;
  }
}

function App() {
  const [attendance, dispatch] = useReducer(attendanceReducer, initialAttendances);
  const [nameFilter, setNameFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const searchRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('attendanceData');
    if (saved) {
      dispatch({ type: 'SET_STATE', payload: JSON.parse(saved) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('attendanceData', JSON.stringify(attendance));
  }, [attendance]);

  const filteredAttendance = useMemo(() => {
    return attendance.filter(item => {
      const nameMatch = item.name.toLowerCase().includes(nameFilter.toLowerCase());
      const statusMatch = statusFilter === 'ALL' || item.status === statusFilter;
      return nameMatch && statusMatch;
    });
  }, [attendance, nameFilter, statusFilter]);

  const statistics = useMemo(() => {
    const total = filteredAttendance.length;
    const present = filteredAttendance.filter(item => item.status === 'PRESENT').length;
    const percentage = total > 0 ? ((present / total) * 100).toFixed(1) : 0;
    return { total, present, percentage };
  }, [filteredAttendance]);

  useEffect(() => {
    if (searchRef.current) {
      searchRef.current.focus();
    }
  }, []);

  const handleKeyPress = (e) => {
    if (e.key === '/') {
      e.preventDefault();
      searchRef.current?.focus();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleToggleStatus = (id) => {
    dispatch({ type: 'TOGGLE_STATUS', id });
  };

  const handleDeleteRecord = (id) => {
    if (window.confirm('Xác nhận xóa học sinh')) {
      dispatch({ type: 'DELETE_RECORD', id });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  return (

    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Hệ thống quản lý điểm danh lớp học</h1>
        </header>

        <div>
            <input ref={searchRef} type="text" placeholder="Tìm theo tên sinh viên" value={nameFilter} onChange={(e) => setNameFilter(e.target.value)} />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="ALL">Tất cả trạng thái</option>
              <option value="PRESENT">Có mặt</option>
              <option value="ABSENT">Vắng mặt</option>
            </select>
          <button>reset bộ lọc</button>
        </div>

        <div>
          <div>Tổng bản ghi: {statistics.total}  Số lần có mặt: {statistics.present}  Tỷ lệ có mặt: {statistics.percentage}%
          </div>
        </div>

        <div>
          <table>
            <thead>
              <tr>
                <th>STT</th>
                <th>Tên học sinh</th>
                <th>Mã lớp</th>
                <th>Ngày</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttendance.length > 0 ? (
                filteredAttendance.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.classId}</td>
                    <td>{formatDate(item.date)}</td>
                    <td>
                      <button
                        className={`status-btn ${item.status.toLowerCase()}`}
                        onClick={() => handleToggleStatus(item.id)}
                      >
                        {item.status === 'PRESENT' ? 'Có mặt' : 'Vắng mặt'}
                      </button>
                    </td>
                    <td>
                      <button onClick={() => handleDeleteRecord(item.id)}> Xóa </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">
                    Không có học sinh
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
