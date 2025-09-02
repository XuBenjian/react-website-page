import React, { useState } from 'react'
import { Form, Input, Button, message, Row, Col, Card } from 'antd'
import { 
  PhoneOutlined, 
  MailOutlined, 
  EnvironmentOutlined, 
  ClockCircleOutlined,
  SendOutlined,
  MessageOutlined
} from '@ant-design/icons'
import { motion } from 'framer-motion'
import styled from 'styled-components'

const { TextArea } = Input

const ContactContainer = styled.div`
  padding-top: 80px;
  min-height: 100vh;
`

const HeroSection = styled.section`
  padding: 80px 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  text-align: center;
`

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  
  .hero-title {
    font-size: 48px;
    font-weight: 800;
    margin-bottom: 24px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    
    @media (max-width: 768px) {
      font-size: 36px;
    }
  }
  
  .hero-subtitle {
    font-size: 18px;
    color: #6b7280;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;
  }
`

const ContentSection = styled.section`
  padding: 80px 0;
`

const ContentContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`

const ContactForm = styled.div`
  .contact-form {
    background: white;
    padding: 32px;
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    
    .form-title {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 24px;
      color: #1a1a2e;
    }
    
    .ant-form-item {
      margin-bottom: 24px;
    }
    
    .ant-input,
    .ant-input-affix-wrapper {
      border-radius: 8px;
      border: 2px solid #e5e7eb;
      padding: 12px 16px;
      font-size: 16px;
      
      &:focus,
      &:hover {
        border-color: #667eea;
        box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
      }
    }
    
    .ant-btn {
      height: 48px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
      }
    }
  }
`

const ContactInfo = styled.div`
  .contact-info-card {
    background: white;
    padding: 32px;
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    height: fit-content;
    
    .info-title {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 24px;
      color: #1a1a2e;
    }
    
    .info-item {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
      padding: 16px;
      border-radius: 8px;
      transition: all 0.3s ease;
      
      &:hover {
        background: rgba(102, 126, 234, 0.05);
      }
      
      .info-icon {
        width: 48px;
        height: 48px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 20px;
      }
      
      .info-content {
        .info-label {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 4px;
        }
        
        .info-value {
          font-size: 16px;
          font-weight: 600;
          color: #1a1a2e;
        }
      }
    }
  }
`

const MapSection = styled.section`
  padding: 80px 0;
  background: #f8fafc;
`

const MapContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  
  .map-title {
    font-size: 36px;
    font-weight: 700;
    text-align: center;
    margin-bottom: 48px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .map-placeholder {
    height: 400px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 18px;
    font-weight: 600;
  }
`

const Contact: React.FC = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  const onFinish = async (values: any) => {
    setLoading(true)
    try {
      // 模拟提交请求
      await new Promise(resolve => setTimeout(resolve, 1000))
      message.success('消息发送成功！我们会尽快回复您。')
      form.resetFields()
    } catch (error) {
      message.error('发送失败，请稍后重试。')
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    {
      icon: PhoneOutlined,
      label: '电话',
      value: '+86 138-0000-0000'
    },
    {
      icon: MailOutlined,
      label: '邮箱',
      value: 'contact@reacttech.com'
    },
    {
      icon: EnvironmentOutlined,
      label: '地址',
      value: '北京市朝阳区科技园区创新大厦A座1001室'
    },
    {
      icon: ClockCircleOutlined,
      label: '工作时间',
      value: '周一至周五 9:00-18:00'
    }
  ]

  return (
    <ContactContainer>
      {/* Hero 区域 */}
      <HeroSection>
        <HeroContent>
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            联系我们
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            有任何问题或合作意向，欢迎随时与我们联系
          </motion.p>
        </HeroContent>
      </HeroSection>

      {/* 联系表单和信息 */}
      <ContentSection>
        <ContentContainer>
          <ContactGrid>
            <ContactForm>
              <motion.div
                className="contact-form"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="form-title">发送消息</h3>
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={onFinish}
                  autoComplete="off"
                >
                  <Form.Item
                    name="name"
                    label="姓名"
                    rules={[{ required: true, message: '请输入您的姓名' }]}
                  >
                    <Input placeholder="请输入您的姓名" />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label="邮箱"
                    rules={[
                      { required: true, message: '请输入您的邮箱' },
                      { type: 'email', message: '请输入正确的邮箱格式' }
                    ]}
                  >
                    <Input placeholder="请输入您的邮箱" />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    label="电话"
                    rules={[{ required: true, message: '请输入您的电话' }]}
                  >
                    <Input placeholder="请输入您的电话" />
                  </Form.Item>

                  <Form.Item
                    name="subject"
                    label="主题"
                    rules={[{ required: true, message: '请输入消息主题' }]}
                  >
                    <Input placeholder="请输入消息主题" />
                  </Form.Item>

                  <Form.Item
                    name="message"
                    label="消息内容"
                    rules={[{ required: true, message: '请输入消息内容' }]}
                  >
                    <TextArea 
                      rows={6} 
                      placeholder="请输入您的消息内容..."
                      showCount
                      maxLength={500}
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button 
                      type="primary" 
                      htmlType="submit" 
                      loading={loading}
                      icon={<SendOutlined />}
                      block
                    >
                      发送消息
                    </Button>
                  </Form.Item>
                </Form>
              </motion.div>
            </ContactForm>

            <ContactInfo>
              <motion.div
                className="contact-info-card"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="info-title">联系信息</h3>
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    className="info-item"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="info-icon">
                      <info.icon />
                    </div>
                    <div className="info-content">
                      <div className="info-label">{info.label}</div>
                      <div className="info-value">{info.value}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </ContactInfo>
          </ContactGrid>
        </ContentContainer>
      </ContentSection>

      {/* 地图区域 */}
      <MapSection>
        <MapContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="map-title">我们的位置</h2>
            <div className="map-placeholder">
              <MessageOutlined style={{ fontSize: '48px', marginRight: '16px' }} />
              地图位置展示
            </div>
          </motion.div>
        </MapContainer>
      </MapSection>
    </ContactContainer>
  )
}

export default Contact
