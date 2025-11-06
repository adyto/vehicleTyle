import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Spin, Button } from 'antd';
import { getVehicleDetail } from '../api/tecDocApi';
function VehicleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['vehicleDetail', id],
    queryFn: () => getVehicleDetail(id!),
  });
  if (isLoading) return <Spin size="large" />;
  if (isError) return <p>Gagal memuat data kendaraan.</p>;
  console.log(id);
  console.log(data);
  return (
    <>
      <Card
        title={`${data.manufacturerName} ${data.modelName}`}
        extra={
          <Button type="default" onClick={() => navigate(-1)}>
            Back
          </Button>
        }
      >
        <p>
          <b>Fuel Type:</b> {data.fuelTypeName}
        </p>
        <p>
          <b>Horse Power:</b> {data.powerHpFrom} - {data.powerHpTo} HP
        </p>
        <p>
          <b>Engine:</b> {data.engineCapacity}
        </p>
        <p>
          <b>Transmission:</b> {data.transmission}
        </p>
        <p>
          <b>Years:</b> {data.yearRange}
        </p>
        <p>{data.description}</p>
      </Card>
    </>
    // <h1>asd</h1>
  );
}
export default VehicleDetail;
