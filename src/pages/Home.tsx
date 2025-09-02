import React, { useState, useEffect, useRef } from 'react'
import { Button, Tabs, Card, Statistic, Row, Col } from 'antd'
import { 
  SettingOutlined, 
  ApiOutlined, 
  BarChartOutlined, 
  CloudOutlined,
  CheckOutlined,
  UserOutlined,
  StarOutlined,
  ThunderboltOutlined
} from '@ant-design/icons'
import { motion, useInView } from 'framer-motion'
import styled from 'styled-components'

const HomeContainer = styled.div`
  padding-top: 80px;
`

// Hero 区域
const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
`

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
  position: relative;
  z-index: 2;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 32px;
  }
`

const HeroText = styled.div`
  .hero-title {
    font-size: 48px;
    font-weight: 800;
    line-height: 1.1;
    margin-bottom: 24px;
    
    @media (max-width: 768px) {
      font-size: 36px;
    }
    
    .title-line {
      display: block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }
  
  .hero-subtitle {
    font-size: 18px;
    color: #6b7280;
    margin-bottom: 32px;
    line-height: 1.6;
  }
  
  .hero-actions {
    display: flex;
    gap: 16px;
    
    @media (max-width: 768px) {
      justify-content: center;
      flex-wrap: wrap;
    }
  }
`

const HeroVisual = styled.div`
  position: relative;
  height: 500px;
  
  @media (max-width: 1024px) {
    height: 300px;
  }
`

const HeroImage = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #f093fb 0%, #667eea 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`

const FloatingCard = styled(motion.div)<{ $position: string }>`
  position: absolute;
  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #1a1a2e;
  
  ${props => {
    switch (props.$position) {
      case 'top-left':
        return 'top: 20%; left: 10%;'
      case 'bottom-right':
        return 'top: 60%; right: 10%;'
      case 'bottom-left':
        return 'bottom: 20%; left: 20%;'
      default:
        return ''
    }
  }}
`

// Tab 切换区域
const TabsSection = styled.section`
  padding: 96px 0;
  background: #f8fafc;
`

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 48px;
  
  .section-title {
    font-size: 36px;
    font-weight: 700;
    margin-bottom: 16px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .section-subtitle {
    font-size: 18px;
    color: #6b7280;
    max-width: 600px;
    margin: 0 auto;
  }
`

const TabsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  
  .ant-tabs {
    .ant-tabs-nav {
      margin-bottom: 48px;
      
      .ant-tabs-nav-wrap {
        justify-content: center;
      }
      
      .ant-tabs-tab {
        font-size: 18px;
        font-weight: 600;
        padding: 16px 32px;
        border-radius: 12px;
        transition: all 0.3s ease;
        
        &.ant-tabs-tab-active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: transparent;
        }
        
        &:hover:not(.ant-tabs-tab-active) {
          color: #667eea;
          background: rgba(102, 126, 234, 0.1);
        }
      }
    }
  }
`

const TabContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`

const TabVisual = styled.div<{ $bgColor: string }>`
  .tab-image {
    height: 300px;
    background: ${props => props.$bgColor};
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  }
`

const TabInfo = styled.div`
  .tab-title {
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 16px;
    color: #1a1a2e;
  }
  
  .tab-description {
    font-size: 18px;
    color: #6b7280;
    margin-bottom: 24px;
    line-height: 1.6;
  }
  
  .tab-features {
    margin-bottom: 32px;
    
    .feature-item {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
      font-size: 16px;
      color: #1a1a2e;
    }
  }
`

// 特色功能区域
const FeaturesSection = styled.section`
  padding: 96px 0;
`

const FeaturesGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
`

const FeatureCard = styled(motion.div)`
  text-align: center;
  padding: 32px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
  
  .feature-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 24px;
    background: #f8fafc;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .feature-title {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #1a1a2e;
  }
  
  .feature-description {
    color: #6b7280;
    line-height: 1.6;
  }
`

// 数据统计区域
const StatsSection = styled.section`
  padding: 96px 0;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
`

const StatsGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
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
    
    .stat-suffix {
      color: #f093fb;
    }
  }
  
  .stat-label {
    font-size: 18px;
    color: rgba(255, 255, 255, 0.8);
  }
`

// CTA 区域
const CTASection = styled.section`
  padding: 96px 0;
  background: #f8fafc;
`

const CTAContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
  
  .cta-title {
    font-size: 36px;
    font-weight: 700;
    margin-bottom: 16px;
    color: #1a1a2e;
  }
  
  .cta-subtitle {
    font-size: 18px;
    color: #6b7280;
    margin-bottom: 32px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }
  
  .cta-actions {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
  }
`

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState('ai')
  const statsRef = useRef(null)
  const isStatsInView = useInView(statsRef, { once: true })

  // Tab 数据
  const tabs = [
    {
      key: 'ai',
      label: '人工智能',
      title: 'AI 智能解决方案',
      description: '利用最新的人工智能技术，为企业提供智能化升级服务，包括机器学习、自然语言处理、计算机视觉等。',
      icon: SettingOutlined,
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      features: [
        '智能数据分析',
        '自动化流程优化',
        '预测性维护',
        '智能客服系统'
      ]
    },
    {
      key: 'iot',
      label: '物联网',
      title: 'IoT 物联网平台',
      description: '构建完整的物联网生态系统，实现设备互联、数据采集、远程监控和智能控制。',
      icon: ApiOutlined,
      color: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
      features: [
        '设备连接管理',
        '实时数据监控',
        '智能设备控制',
        '数据分析报告'
      ]
    },
    {
      key: 'bigdata',
      label: '大数据',
      title: '大数据分析平台',
      description: '提供强大的数据处理和分析能力，帮助企业从海量数据中挖掘有价值的信息和洞察。',
      icon: BarChartOutlined,
      color: 'linear-gradient(135deg, #f093fb 0%, #667eea 100%)',
      features: [
        '海量数据处理',
        '实时数据分析',
        '可视化报表',
        '预测分析模型'
      ]
    },
    {
      key: 'cloud',
      label: '云计算',
      title: '云原生解决方案',
      description: '基于云原生架构，提供弹性、可扩展、高可用的云服务解决方案。',
      icon: CloudOutlined,
      color: 'linear-gradient(135deg, #4ade80 0%, #60a5fa 100%)',
      features: [
        '容器化部署',
        '微服务架构',
        '自动扩缩容',
        '高可用保障'
      ]
    }
  ]

  // 特色功能数据
  const features = [
    {
      id: 1,
      title: '专业团队',
      description: '拥有多年经验的技术专家团队，为您提供最专业的技术支持',
      icon: UserOutlined,
      color: '#667eea'
    },
    {
      id: 2,
      title: '创新技术',
      description: '持续关注前沿技术发展，为客户提供最先进的技术解决方案',
      icon: StarOutlined,
      color: '#fbbf24'
    },
    {
      id: 3,
      title: '优质服务',
      description: '7x24小时技术支持，确保您的系统稳定运行',
      icon: SettingOutlined,
      color: '#4ade80'
    },
    {
      id: 4,
      title: '快速响应',
      description: '快速响应客户需求，提供及时有效的解决方案',
      icon: ThunderboltOutlined,
      color: '#f093fb'
    }
  ]

  // 统计数据
  const stats = [
    { id: 1, value: 500, suffix: '+', label: '成功项目' },
    { id: 2, value: 100, suffix: '+', label: '企业客户' },
    { id: 3, value: 50, suffix: '+', label: '技术专家' },
    { id: 4, value: 99, suffix: '%', label: '客户满意度' }
  ]

  const handleTabChange = (key: string) => {
    setActiveTab(key)
  }

  const currentTab = tabs.find(tab => tab.key === activeTab) || tabs[0]

  return (
    <HomeContainer>
      {/* Hero 区域 */}
      <HeroSection>
        <HeroContent>
          <HeroText>
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="title-line">创新科技</span>
              <motion.span 
                className="title-line"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                引领未来
              </motion.span>
            </motion.h1>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              我们致力于为客户提供最前沿的技术解决方案，助力企业数字化转型
            </motion.p>
            <motion.div 
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button 
                type="primary" 
                size="large"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: 600,
                  padding: '16px 32px',
                  fontSize: '18px'
                }}
              >
                开始探索
              </Button>
              <Button 
                size="large"
                style={{
                  background: 'transparent',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  borderRadius: '12px',
                  fontWeight: 600,
                  padding: '16px 32px',
                  fontSize: '18px'
                }}
              >
                了解更多
              </Button>
            </motion.div>
          </HeroText>
          <HeroVisual>
            <HeroImage>
              <FloatingCard
                $position="top-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, -20, 0] }}
                transition={{ duration: 0.8, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <SettingOutlined style={{ color: '#667eea', fontSize: '24px' }} />
                <span>AI 技术</span>
              </FloatingCard>
              <FloatingCard
                $position="bottom-right"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, -20, 0] }}
                transition={{ duration: 0.8, delay: 1.0, repeat: Infinity, ease: "easeInOut" }}
              >
                <ApiOutlined style={{ color: '#764ba2', fontSize: '24px' }} />
                <span>物联网</span>
              </FloatingCard>
              <FloatingCard
                $position="bottom-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, -20, 0] }}
                transition={{ duration: 0.8, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <BarChartOutlined style={{ color: '#f093fb', fontSize: '24px' }} />
                <span>大数据</span>
              </FloatingCard>
            </HeroImage>
          </HeroVisual>
        </HeroContent>
      </HeroSection>

      {/* Tab 切换区域 */}
      <TabsSection>
        <SectionHeader>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            我们的核心服务
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            选择您感兴趣的服务领域，了解更多详情
          </motion.p>
        </SectionHeader>
        
        <TabsContainer>
          <Tabs
            activeKey={activeTab}
            onChange={handleTabChange}
            type="card"
            items={tabs.map(tab => ({
              key: tab.key,
              label: tab.label,
              children: (
                <TabContent>
                  <TabVisual $bgColor={tab.color}>
                    <div className="tab-image">
                      <tab.icon style={{ fontSize: '80px', color: 'white' }} />
                    </div>
                  </TabVisual>
                  <TabInfo>
                    <h3 className="tab-title">{tab.title}</h3>
                    <p className="tab-description">{tab.description}</p>
                    <div className="tab-features">
                      {tab.features.map((feature, index) => (
                        <div key={index} className="feature-item">
                          <CheckOutlined style={{ color: '#4ade80' }} />
                          {feature}
                        </div>
                      ))}
                    </div>
                    <Button 
                      type="primary"
                      size="large"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        borderRadius: '12px',
                        fontWeight: 600,
                        padding: '16px 32px',
                        fontSize: '18px'
                      }}
                    >
                      了解更多
                    </Button>
                  </TabInfo>
                </TabContent>
              )
            }))}
          />
        </TabsContainer>
      </TabsSection>

      {/* 特色功能区域 */}
      <FeaturesSection>
        <SectionHeader>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            为什么选择我们
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            专业的团队，优质的服务，值得信赖的选择
          </motion.p>
        </SectionHeader>
        
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="feature-icon">
                <feature.icon style={{ fontSize: '40px', color: feature.color }} />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesSection>

      {/* 数据统计区域 */}
      <StatsSection ref={statsRef}>
        <StatsGrid>
          {stats.map((stat, index) => (
            <StatItem
              key={stat.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isStatsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="stat-number">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={isStatsInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 2, delay: index * 0.1 + 0.5 }}
                >
                  {stat.value}
                </motion.span>
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <p className="stat-label">{stat.label}</p>
            </StatItem>
          ))}
        </StatsGrid>
      </StatsSection>

      {/* CTA 区域 */}
      <CTASection>
        <CTAContent>
          <motion.h2 
            className="cta-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            准备开始您的项目了吗？
          </motion.h2>
          <motion.p 
            className="cta-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            联系我们，让我们一起创造美好的未来
          </motion.p>
          <motion.div 
            className="cta-actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button 
              type="primary"
              size="large"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: '12px',
                fontWeight: 600,
                padding: '16px 32px',
                fontSize: '18px'
              }}
            >
              立即咨询
            </Button>
            <Button 
              size="large"
              style={{
                background: 'transparent',
                color: '#667eea',
                border: '2px solid #667eea',
                borderRadius: '12px',
                fontWeight: 600,
                padding: '16px 32px',
                fontSize: '18px'
              }}
            >
              查看案例
            </Button>
          </motion.div>
        </CTAContent>
      </CTASection>
    </HomeContainer>
  )
}

export default Home
