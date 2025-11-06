import { getVehicleTypes } from '../api/tecDocApi';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Card,
  Row,
  Col,
  Pagination,
  Spin,
  Typography,
  Empty,
  Button,
  Table,
} from 'antd';
const { Title } = Typography;

function ManufactureList() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const { data, isLoading, isError } = useQuery({
    queryKey: ['vehicleTypes', page],
    queryFn: () => getVehicleTypes(page, pageSize),
    // keepPreviousData: true,
  });
  console.log(data?.data);
  console.log(data);
  // console.log(data.total);
  console.log('🔹 Fetching page:', page);
  console.log('🔹 Data fetched:', data);

  if (isLoading) return <p>Loading data...</p>;
  if (isError) return <p>Gagal memuat data kendaraan.</p>;

  const columns = [
    {
      title: 'Manufacturer',
      dataIndex: 'manufacturerName',
      key: 'manufacturerName',
    },
    {
      title: 'Model',
      dataIndex: 'modelName',
      key: 'modelName',
    },
    {
      title: 'Fuel Type',
      dataIndex: 'fuelTypeName',
      key: 'fuelTypeName',
    },
    {
      title: 'Power (HP)',
      key: 'powerHp',
      render: (record: any) => `${record.powerHpFrom} - ${record.powerHpTo}`,
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => (
        <Button
          type="primary"
          onClick={() => navigate(`/vehicleDetail/${record.id}`)}
        >
          Detail
        </Button>
      ),
    },
  ];
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px' }}>Vehicle List</h2>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data?.data}
        loading={isLoading}
        pagination={{
          current: page,
          pageSize,
          total: data?.totalCount,
          onChange: (newPage) => setPage(newPage),
        }}
        bordered
      />
    </div>
    // <h1>123</h1>
  );
}

export default ManufactureList;
