import type { AnnouncementDto, AnnouncementUpdateCommand } from '@/shared/api';
import { Button, Form, Input, Switch, Typography, Space, message } from 'antd';
import { useEffect } from 'react';
import {
  useGetAnnouncementQuery,
  useUpdateAnnouncementMutation,
} from '../model/stateApiForMockData';

type AnnouncementFormValues = {
  enabled: boolean;
  announcement: AnnouncementDto | null;
};

export const AnnouncementEditor = () => {
  const { data, isLoading, isError } = useGetAnnouncementQuery();
  const [updateAnnouncement, { isLoading: isSaving }] =
    useUpdateAnnouncementMutation();

  const { Text } = Typography;

  const [form] = Form.useForm<AnnouncementFormValues>();

  const enable = Form.useWatch('enabled', form);

  const validateMessages = {
    required: '${label} is required',
  };

  const handleSubmit = async (values: AnnouncementFormValues) => {
    const newData: AnnouncementUpdateCommand = {
      announcement: values.enabled ? values.announcement : null,
    };

    try {
      await updateAnnouncement(newData).unwrap();
      message.success('Successfully saved', 2);
    } catch (err) {
      console.error('updateAnnouncement error', err);
      message.error('Saving error', 3);
    }
  };

  useEffect(() => {
    if (!data) return;

    const hasAnnouncement = Boolean(data.announcement);

    form.setFieldsValue({
      enabled: hasAnnouncement,
      announcement: data.announcement ?? {
        message: '',
        icon_url: null,
        is_application_available: false,
      },
    });
  }, [data, form]);

  if (isLoading) return <div className="p-4">Loading...</div>;
  if (isError) return <div className="p-4">Data error</div>;

  return (
    <div className="p-4">
      <Form
        form={form}
        layout="vertical"
        validateMessages={validateMessages}
        onFinish={handleSubmit}
        disabled={isSaving}
      >
        <Form.Item
          name="enabled"
          layout="horizontal"
          label="Announcement Exist"
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>
        {enable && (
          <>
            <Form.Item
              name={['announcement', 'message']}
              label="Message:"
              rules={[{ required: true }]}
            >
              <Input.TextArea />
            </Form.Item>
            <Form.Item name={['announcement', 'icon_url']} label="Icon url:">
              <Input />
            </Form.Item>
            <Form.Item
              layout="horizontal"
              name={['announcement', 'is_application_available']}
              label="Application available"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
          </>
        )}

        <Form.Item label={null}>
          <Space>
            <Button type="primary" htmlType="submit" loading={isSaving}>
              Submit
            </Button>

            {isSaving && <Text type="secondary">Saving...</Text>}
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
};
