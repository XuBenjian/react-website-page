import React, { useState } from 'react'
import { Card, Row, Col, Tag, Button, Modal } from 'antd'
import { 
  EyeOutlined, 
  LinkOutlined, 
  GithubOutlined,
  MobileOutlined,
  DesktopOutlined,
  CloudOutlined
} from '@ant-design/icons'
import { motion } from 'framer-motion'
import styled from 'styled-components'

const PortfolioContainer = styled.div`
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

const FilterTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 48px;
  flex-wrap: wrap;
  
  .filter-tab {
    padding: 8px 24px;
    border-radius: 24px;
    border: 2px solid #e5e7eb;
    background: white;
    color: #6b7280;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
    
    &.active {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-color: transparent;
    }
    
    &:hover:not(.active) {
      border-color: #667eea;
      color: #667eea;
    }
  }
`

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
`

const PortfolioCard = styled(motion.div)`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
  
  .portfolio-image {
    height: 250px;
    position: relative;
    overflow: hidden;
    
    .image-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      opacity: 0;
      transition: opacity 0.3s ease;
      
      .overlay-btn {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: white;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
        
        &:hover {
          background: #667eea;
          color: white;
          transform: scale(1.1);
        }
      }
    }
    
    &:hover .image-overlay {
      opacity: 1;
    }
  }
  
  .portfolio-content {
    padding: 24px;
    
    .portfolio-title {
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 12px;
      color: #1a1a2e;
    }
    
    .portfolio-description {
      color: #6b7280;
      line-height: 1.6;
      margin-bottom: 16px;
    }
    
    .portfolio-tags {
      margin-bottom: 16px;
      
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

const StatsSection = styled.section`
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
  padding: 80px 0;
  margin: 80px 0;
  border-radius: 16px;
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 32px;
  text-align: center;
`

const StatItem = styled(motion.div)`
  .stat-number {
    font-size: 48px;
    font-weight: 800;
    margin-bottom: 16px;
    color: white;
  }
  
  .stat-label {
    font-size: 18px;
    color: rgba(255, 255, 255, 0.8);
  }
`

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState<any>(null)

  const filters = [
    { key: 'all', label: '全部' },
    { key: 'web', label: 'Web应用' },
    { key: 'mobile', label: '移动应用' },
    { key: 'ai', label: 'AI项目' },
    { key: 'iot', label: '物联网' }
  ]

  const projects = [
    {
      id: 1,
      title: '智能电商平台',
      description: '基于React和Node.js构建的现代化电商平台，集成AI推荐系统和实时数据分析功能。',
      image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      tags: ['React', 'Node.js', 'AI', 'MongoDB'],
      category: 'web',
      demoUrl: '#',
      githubUrl: '#',
      features: [
        '智能商品推荐',
        '实时库存管理',
        '多支付方式集成',
        '数据分析仪表板'
      ]
    },
    {
      id: 2,
      title: '智能家居控制App',
      description: '跨平台移动应用，支持智能设备控制、场景管理和语音交互功能。',
      image: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
      tags: ['React Native', 'IoT', 'WebSocket', 'Firebase'],
      category: 'mobile',
      demoUrl: '#',
      githubUrl: '#',
      features: [
        '设备远程控制',
        '智能场景设置',
        '语音助手集成',
        '实时状态监控'
      ]
    },
    {
      id: 3,
      title: 'AI数据分析平台',
      description: '企业级数据分析平台，提供机器学习模型训练和预测分析功能。',
      image: 'linear-gradient(135deg, #f093fb 0%, #667eea 100%)',
      tags: ['Python', 'TensorFlow', 'React', 'Docker'],
      category: 'ai',
      demoUrl: '#',
      githubUrl: '#',
      features: [
        '机器学习模型训练',
        '数据可视化',
        '预测分析',
        '模型部署管理'
      ]
    },
    {
      id: 4,
      title: '工业物联网监控系统',
      description: '实时监控工业设备状态，提供预测性维护和故障预警功能。',
      image: 'linear-gradient(135deg, #4ade80 0%, #60a5fa 100%)',
      tags: ['Vue.js', 'MQTT', 'InfluxDB', 'Grafana'],
      category: 'iot',
      demoUrl: '#',
      githubUrl: '#',
      features: [
        '实时数据采集',
        '设备状态监控',
        '预测性维护',
        '告警通知系统'
      ]
    },
    {
      id: 5,
      title: '企业协作平台',
      description: '集成项目管理、团队协作和文档管理功能的企业级协作平台。',
      image: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis'],
      category: 'web',
      demoUrl: '#',
      githubUrl: '#',
      features: [
        '项目管理工具',
        '实时协作编辑',
        '文档版本控制',
        '团队沟通功能'
      ]
    },
    {
      id: 6,
      title: '智能客服机器人',
      description: '基于自然语言处理的智能客服系统，支持多轮对话和情感分析。',
      image: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      tags: ['Python', 'NLP', 'FastAPI', 'Vue.js'],
      category: 'ai',
      demoUrl: '#',
      githubUrl: '#',
      features: [
        '自然语言理解',
        '多轮对话管理',
        '情感分析',
        '知识库管理'
      ]
    }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const stats = [
    { number: '50+', label: '完成项目' },
    { number: '30+', label: '企业客户' },
    { number: '99%', label: '客户满意度' },
    { number: '24/7', label: '技术支持' }
  ]

  const handleViewProject = (project: any) => {
    setSelectedProject(project)
  }

  const handleCloseModal = () => {
    setSelectedProject(null)
  }

  return (
    <PortfolioContainer>
      {/* Hero 区域 */}
      <HeroSection>
        <HeroContent>
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            作品集
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            展示我们的技术实力和项目经验，每一个项目都是我们专业能力的体现
          </motion.p>
        </HeroContent>
      </HeroSection>

      {/* 项目展示 */}
      <ContentSection>
        <ContentContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle>精选项目</SectionTitle>
            
            <FilterTabs>
              {filters.map(filter => (
                <div
                  key={filter.key}
                  className={`filter-tab ${activeFilter === filter.key ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter.key)}
                >
                  {filter.label}
                </div>
              ))}
            </FilterTabs>

            <PortfolioGrid>
              {filteredProjects.map((project, index) => (
                <PortfolioCard
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="portfolio-image" style={{ background: project.image }}>
                    <div className="image-overlay">
                      <div 
                        className="overlay-btn"
                        onClick={() => handleViewProject(project)}
                      >
                        <EyeOutlined />
                      </div>
                      <div className="overlay-btn">
                        <LinkOutlined />
                      </div>
                      <div className="overlay-btn">
                        <GithubOutlined />
                      </div>
                    </div>
                  </div>
                  <div className="portfolio-content">
                    <h3 className="portfolio-title">{project.title}</h3>
                    <p className="portfolio-description">{project.description}</p>
                    <div className="portfolio-tags">
                      {project.tags.map((tag, tagIndex) => (
                        <Tag key={tagIndex}>{tag}</Tag>
                      ))}
                    </div>
                    <Button 
                      type="primary"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 600,
                        width: '100%'
                      }}
                      onClick={() => handleViewProject(project)}
                    >
                      查看详情
                    </Button>
                  </div>
                </PortfolioCard>
              ))}
            </PortfolioGrid>
          </motion.div>
        </ContentContainer>
      </ContentSection>

      {/* 统计数据 */}
      <StatsSection>
        <ContentContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle style={{ color: 'white' }}>项目成果</SectionTitle>
            <StatsGrid>
              {stats.map((stat, index) => (
                <StatItem
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </StatItem>
              ))}
            </StatsGrid>
          </motion.div>
        </ContentContainer>
      </StatsSection>

      {/* 项目详情模态框 */}
      <Modal
        title={selectedProject?.title}
        open={!!selectedProject}
        onCancel={handleCloseModal}
        footer={null}
        width={800}
        style={{ top: 20 }}
      >
        {selectedProject && (
          <div>
            <div style={{ 
              height: 300, 
              background: selectedProject.image, 
              borderRadius: 12, 
              marginBottom: 24 
            }} />
            <p style={{ color: '#6b7280', lineHeight: 1.6, marginBottom: 24 }}>
              {selectedProject.description}
            </p>
            <div style={{ marginBottom: 24 }}>
              <h4 style={{ marginBottom: 12 }}>技术栈：</h4>
              <div>
                {selectedProject.tags.map((tag: string, index: number) => (
                  <Tag key={index} style={{ marginBottom: 8 }}>{tag}</Tag>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 24 }}>
              <h4 style={{ marginBottom: 12 }}>主要功能：</h4>
              <ul style={{ paddingLeft: 20 }}>
                {selectedProject.features.map((feature: string, index: number) => (
                  <li key={index} style={{ marginBottom: 8, color: '#6b7280' }}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
              <Button 
                type="primary"
                icon={<LinkOutlined />}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 600
                }}
              >
                在线演示
              </Button>
              <Button 
                icon={<GithubOutlined />}
                style={{
                  border: '2px solid #667eea',
                  color: '#667eea',
                  borderRadius: '8px',
                  fontWeight: 600
                }}
              >
                查看源码
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </PortfolioContainer>
  )
}

export default Portfolio
