import React from 'react'
import { Card, Row, Col, Tag, Button } from 'antd'
import { 
  SettingOutlined, 
  ApiOutlined, 
  BarChartOutlined, 
  CloudOutlined,
  CheckOutlined,
  StarOutlined
} from '@ant-design/icons'
import { motion } from 'framer-motion'
import styled from 'styled-components'

const ServicesContainer = styled.div`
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

const SectionTitle = styled.h2`
  font-size: 36px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 48px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  margin-bottom: 80px;
`

const ServiceCard = styled(motion.div)`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
  
  .service-header {
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    
    .service-icon {
      font-size: 80px;
      color: white;
      z-index: 2;
    }
    
    .service-bg {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1;
    }
  }
  
  .service-content {
    padding: 32px;
    
    .service-title {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 16px;
      color: #1a1a2e;
    }
    
    .service-description {
      color: #6b7280;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    
    .service-features {
      margin-bottom: 24px;
      
      .feature-item {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 12px;
        color: #1a1a2e;
      }
    }
    
    .service-tags {
      margin-bottom: 24px;
      
      .ant-tag {
        margin-bottom: 8px;
        border-radius: 16px;
        padding: 4px 12px;
        border: none;
        background: rgba(102, 126, 234, 0.1);
        color: #667eea;
      }
    }
  }
`

const ProcessSection = styled.section`
  background: #f8fafc;
  padding: 80px 0;
  border-radius: 16px;
  margin: 80px 0;
`

const ProcessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
`

const ProcessStep = styled(motion.div)`
  text-align: center;
  padding: 32px;
  
  .step-number {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 24px;
    color: white;
    font-size: 24px;
    font-weight: 700;
  }
  
  .step-title {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #1a1a2e;
  }
  
  .step-description {
    color: #6b7280;
    line-height: 1.6;
  }
`

const Services: React.FC = () => {
  const services = [
    {
      icon: SettingOutlined,
      title: 'AI 智能解决方案',
      description: '利用最新的人工智能技术，为企业提供智能化升级服务，包括机器学习、自然语言处理、计算机视觉等。',
      features: [
        '智能数据分析',
        '自动化流程优化',
        '预测性维护',
        '智能客服系统'
      ],
      tags: ['AI', '机器学习', '深度学习', 'NLP'],
      bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: ApiOutlined,
      title: 'IoT 物联网平台',
      description: '构建完整的物联网生态系统，实现设备互联、数据采集、远程监控和智能控制。',
      features: [
        '设备连接管理',
        '实时数据监控',
        '智能设备控制',
        '数据分析报告'
      ],
      tags: ['IoT', '传感器', '边缘计算', '实时监控'],
      bgColor: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)'
    },
    {
      icon: BarChartOutlined,
      title: '大数据分析平台',
      description: '提供强大的数据处理和分析能力，帮助企业从海量数据中挖掘有价值的信息和洞察。',
      features: [
        '海量数据处理',
        '实时数据分析',
        '可视化报表',
        '预测分析模型'
      ],
      tags: ['大数据', '数据分析', '可视化', '预测分析'],
      bgColor: 'linear-gradient(135deg, #f093fb 0%, #667eea 100%)'
    },
    {
      icon: CloudOutlined,
      title: '云原生解决方案',
      description: '基于云原生架构，提供弹性、可扩展、高可用的云服务解决方案。',
      features: [
        '容器化部署',
        '微服务架构',
        '自动扩缩容',
        '高可用保障'
      ],
      tags: ['云计算', '容器化', '微服务', 'DevOps'],
      bgColor: 'linear-gradient(135deg, #4ade80 0%, #60a5fa 100%)'
    }
  ]

  const processSteps = [
    {
      number: '01',
      title: '需求分析',
      description: '深入了解客户需求，制定详细的技术方案和实施计划'
    },
    {
      number: '02',
      title: '方案设计',
      description: '基于需求分析结果，设计最优的技术架构和解决方案'
    },
    {
      number: '03',
      title: '开发实施',
      description: '采用敏捷开发模式，快速迭代，确保项目按时交付'
    },
    {
      number: '04',
      title: '测试部署',
      description: '全面测试系统功能，确保稳定性和安全性，然后部署上线'
    },
    {
      number: '05',
      title: '运维支持',
      description: '提供7x24小时技术支持，确保系统稳定运行'
    }
  ]

  return (
    <ServicesContainer>
      {/* Hero 区域 */}
      <HeroSection>
        <HeroContent>
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            我们的服务
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            提供全方位的技术解决方案，助力企业数字化转型
          </motion.p>
        </HeroContent>
      </HeroSection>

      {/* 服务列表 */}
      <ContentSection>
        <ContentContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle>核心服务</SectionTitle>
            <ServicesGrid>
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="service-header">
                    <div 
                      className="service-bg"
                      style={{ background: service.bgColor }}
                    />
                    <service.icon className="service-icon" />
                  </div>
                  <div className="service-content">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                    <div className="service-features">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="feature-item">
                          <CheckOutlined style={{ color: '#4ade80' }} />
                          {feature}
                        </div>
                      ))}
                    </div>
                    <div className="service-tags">
                      {service.tags.map((tag, tagIndex) => (
                        <Tag key={tagIndex}>{tag}</Tag>
                      ))}
                    </div>
                    <Button 
                      type="primary"
                      size="large"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 600,
                        width: '100%'
                      }}
                    >
                      了解更多
                    </Button>
                  </div>
                </ServiceCard>
              ))}
            </ServicesGrid>
          </motion.div>
        </ContentContainer>
      </ContentSection>

      {/* 服务流程 */}
      <ProcessSection>
        <ContentContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle>服务流程</SectionTitle>
            <ProcessGrid>
              {processSteps.map((step, index) => (
                <ProcessStep
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="step-number">{step.number}</div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </ProcessStep>
              ))}
            </ProcessGrid>
          </motion.div>
        </ContentContainer>
      </ProcessSection>

      {/* 服务优势 */}
      <ContentSection>
        <ContentContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle>服务优势</SectionTitle>
            <Row gutter={[32, 32]}>
              <Col xs={24} sm={12} md={6}>
                <Card
                  hoverable
                  style={{ textAlign: 'center', height: '100%' }}
                  bodyStyle={{ padding: '32px' }}
                >
                  <StarOutlined style={{ fontSize: '48px', color: '#fbbf24', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '12px' }}>
                    专业团队
                  </h3>
                  <p style={{ color: '#6b7280', lineHeight: 1.6 }}>
                    拥有多年经验的技术专家团队
                  </p>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Card
                  hoverable
                  style={{ textAlign: 'center', height: '100%' }}
                  bodyStyle={{ padding: '32px' }}
                >
                  <SettingOutlined style={{ fontSize: '48px', color: '#667eea', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '12px' }}>
                    技术先进
                  </h3>
                  <p style={{ color: '#6b7280', lineHeight: 1.6 }}>
                    采用最新的技术栈和开发工具
                  </p>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Card
                  hoverable
                  style={{ textAlign: 'center', height: '100%' }}
                  bodyStyle={{ padding: '32px' }}
                >
                  <CheckOutlined style={{ fontSize: '48px', color: '#4ade80', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '12px' }}>
                    质量保证
                  </h3>
                  <p style={{ color: '#6b7280', lineHeight: 1.6 }}>
                    严格的质量控制和测试流程
                  </p>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Card
                  hoverable
                  style={{ textAlign: 'center', height: '100%' }}
                  bodyStyle={{ padding: '32px' }}
                >
                  <ApiOutlined style={{ fontSize: '48px', color: '#f093fb', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '12px' }}>
                    持续支持
                  </h3>
                  <p style={{ color: '#6b7280', lineHeight: 1.6 }}>
                    提供长期的技术支持和维护
                  </p>
                </Card>
              </Col>
            </Row>
          </motion.div>
        </ContentContainer>
      </ContentSection>
    </ServicesContainer>
  )
}

export default Services
