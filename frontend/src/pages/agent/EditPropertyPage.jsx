import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import LoadingPage from '../../components/ui/LoadingPage';
import { propertiesAPI } from '../../services/api';
import AddPropertyPage from './AddPropertyPage';

// EditPropertyPage reuses AddPropertyPage form with pre-filled data
export default function EditPropertyPage() {
    const { id } = useParams();
    const { data, isLoading } = useQuery({
        queryKey: ['property', id],
        queryFn: () => propertiesAPI.getById(id).then(r => r.data.property),
    });
    if (isLoading) return <LoadingPage />;
    return <AddPropertyPage existingProperty={data} />;
}
