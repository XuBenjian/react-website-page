import React from 'react'
import { Card, Row, Col, Timeline, Avatar } from 'antd'
import { 
  TeamOutlined, 
  TrophyOutlined, 
  RocketOutlined, 
  HeartOutlined 
} from '@ant-design/icons'
import { motion } from 'framer-motion'
import styled from 'styled-components'

const AboutContainer = styled.div`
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

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
  margin-bottom: 80px;
`

const ValueCard = styled(motion.div)`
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
  
  .value-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 24px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .value-title {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #1a1a2e;
  }
  
  .value-description {
    color: #6b7280;
    line-height: 1.6;
  }
`

const TimelineSection = styled.div`
  background: #f8fafc;
  padding: 80px 0;
  border-radius: 16px;
  margin: 80px 0;
`

const TimelineContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`

const About: React.FC = () => {
  const values = [
    {
      icon: TeamOutlined,
      title: '团队协作',
      description: '我们相信团队的力量，通过协作创造更大的价值'
    },
    {
      icon: TrophyOutlined,
      title: '追求卓越',
      description: '不断追求技术卓越，为客户提供最优质的服务'
    },
    {
      icon: RocketOutlined,
      title: '创新驱动',
      description: '以创新为驱动力，持续探索前沿技术'
    },
    {
      icon: HeartOutlined,
      title: '客户至上',
      description: '始终以客户需求为中心，提供贴心服务'
    }
  ]

  const timelineItems = [
    {
      year: '2020',
      title: '公司成立',
      description: 'ReactTech 正式成立，专注于前沿技术研发'
    },
    {
      year: '2021',
      title: '技术突破',
      description: '在AI和物联网领域取得重大技术突破'
    },
    {
      year: '2022',
      title: '市场拓展',
      description: '服务客户超过50家，获得行业认可'
    },
    {
      year: '2023',
      title: '国际化',
      description: '业务拓展至海外市场，建立国际合作伙伴关系'
    },
    {
      year: '2024',
      title: '持续创新',
      description: '持续投入研发，为客户创造更大价值'
    }
  ]

  return (
    <AboutContainer>
      {/* Hero 区域 */}
      <HeroSection>
        <HeroContent>
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            关于我们
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            我们是一家专注于前沿技术创新的科技公司，致力于为客户提供最优质的技术解决方案
          </motion.p>
        </HeroContent>
      </HeroSection>

      {/* 公司价值观 */}
      <ContentSection>
        <ContentContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle>我们的价值观</SectionTitle>
            <ValuesGrid>
              {values.map((value, index) => (
                <ValueCard
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="value-icon">
                    <value.icon style={{ fontSize: '40px', color: 'white' }} />
                  </div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </ValueCard>
              ))}
            </ValuesGrid>
          </motion.div>
        </ContentContainer>
      </ContentSection>

      {/* 发展历程 */}
      <TimelineSection>
        <TimelineContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle>发展历程</SectionTitle>
            <Timeline
              items={timelineItems.map((item, index) => ({
                dot: (
                  <Avatar
                    size={40}
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      fontWeight: 'bold'
                    }}
                  >
                    {item.year.slice(-2)}
                  </Avatar>
                ),
                children: (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>
                      {item.title}
                    </h3>
                    <p style={{ color: '#6b7280', lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  </motion.div>
                )
              }))}
            />
          </motion.div>
        </TimelineContainer>
      </TimelineSection>

      {/* 团队介绍 */}
      <ContentSection>
        <ContentContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle>我们的团队</SectionTitle>
            <Row gutter={[32, 32]}>
              <Col xs={24} sm={12} md={8}>
                <Card
                  hoverable
                  cover={
                    <div style={{ height: 200, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Avatar size={80} style={{ background: 'white', color: '#667eea' }}>
                        张
                      </Avatar>
                    </div>
                  }
                >
                  <Card.Meta
                    title="张工程师"
                    description="技术总监，10年+ 前端开发经验"
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card
                  hoverable
                  cover={
                    <div style={{ height: 200, background: 'linear-gradient(135deg, #f093fb 0%, #667eea 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Avatar size={80} style={{ background: 'white', color: '#f093fb' }}>
                        李
                      </Avatar>
                    </div>
                  }
                >
                  <Card.Meta
                    title="李设计师"
                    description="UI/UX 设计师，专注用户体验设计"
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card
                  hoverable
                  cover={
                    <div style={{ height: 200, background: 'linear-gradient(135deg, #4ade80 0%, #60a5fa 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Avatar size={80} style={{ background: 'white', color: '#4ade80' }}>
                        王
                      </Avatar>
                    </div>
                  }
                >
                  <Card.Meta
                    title="王产品经理"
                    description="产品经理，负责产品规划和需求分析"
                  />
                </Card>
              </Col>
            </Row>
          </motion.div>
        </ContentContainer>
      </ContentSection>
    </AboutContainer>
  )
}

export default About
