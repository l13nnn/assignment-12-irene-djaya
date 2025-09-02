import React from 'react';
import { Table } from 'antd';

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Class',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Score',
    dataIndex: 'score',
    key: 'score',
  },
];

const dataSource = [
  { key: '1', name: 'Abigail Milka Kornelius', class: 'Desain Grafis', score: 75 },
  { key: '2', name: 'Evelyn Lierianti', class: 'PPKN', score: 80 },
  { key: '3', name: 'Felicia Audrey', class: 'Bahasa Inggris', score: 85 },
  { key: '4', name: 'Irene Djaya', class: 'Pendidikan Agama', score: 90 },
  { key: '5', name: 'Jenifer', class: 'PKWU', score: 95 },
  { key: '6', name: 'Jesslyn Amanda', class: 'Bahasa Indonesia', score: 75 },
  { key: '7', name: 'Jesslyn Sahabat', class: 'Matematika', score: 80 },
  { key: '8', name: 'Kelly Leticia', class: 'Desain Grafis', score: 85 },
  { key: '9', name: 'Laurent Florensia', class: 'PPKN', score: 90 },
  { key: '10', name: 'Yifang', class: 'Bahasa Inggris', score: 95 },
];

export default function TablePagination() {
  return (
    <div style={{ padding: 24 }}>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
};