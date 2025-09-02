import React, { useState } from 'react'
import { Layout, Input, Button, message } from 'antd'
import { Link } from 'react-router-dom'
import { 
  SettingOutlined, 
  WechatOutlined, 
  ShareAltOutlined, 
  GithubOutlined, 
  LinkedinOutlined 
} from '@ant-design/icons'
import { motion } from 'framer-motion'
import styled from 'styled-components'

const { Footer: AntFooter } = Layout

const StyledFooter = styled(AntFooter)`
  position: relative;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
  padding: 96px 0 48px;
  overflow: hidden;
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const FooterMain = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1.5fr;
  gap: 48px;
  margin-bottom: 48px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`

const FooterSection = styled.div`
  &:first-child {
    @media (max-width: 1024px) {
      grid-column: 1 / -1;
    }
  }
  
  h3 {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 24px;
    color: white;
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.6;
    margin-bottom: 24px;
  }
`

const FooterLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  
  .logo-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .logo-text {
    font-size: 20px;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`

const CompanyDescription = styled.p`
  font-size: 16px;
  margin-bottom: 24px;
`

const SocialLinks = styled.div`
  display: flex;
  gap: 16px;
  
  .social-link {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    transition: all 0.3s ease;
    
    &:hover {
      background: #667eea;
      transform: translateY(-2px);
    }
  }
`

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  
  li {
    margin-bottom: 12px;
    
    a {
      color: rgba(255, 255, 255, 0.8);
      transition: color 0.3s ease;
      
      &:hover {
        color: #667eea;
      }
    }
  }
`

const NewsletterForm = styled.div`
  .ant-input {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 8px;
    color: white;
    
    &::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }
    
    &:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
    }
  }
  
  .ant-input-group-addon {
    background: transparent;
    border: none;
    
    .ant-btn {
      border-radius: 0 8px 8px 0;
      border: none;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
  }
`

const FooterDivider = styled.div`
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 48px 0;
`

const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .footer-bottom-left {
    p {
      color: rgba(255, 255, 255, 0.6);
      margin: 0;
    }
  }
  
  .footer-bottom-right {
    display: flex;
    gap: 24px;
    
    @media (max-width: 768px) {
      gap: 16px;
    }
    
    .footer-link {
      color: rgba(255, 255, 255, 0.6);
      font-size: 14px;
      transition: color 0.3s ease;
      
      &:hover {
        color: #667eea;
      }
    }
  }
`

const BackgroundDecoration = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
`

const DecorationCircle = styled(motion.div)<{ $position: string }>`
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, #f093fb 0%, #667eea 100%);
  opacity: 0.05;
  
  ${props => {
    switch (props.$position) {
      case 'top-right':
        return `
          width: 200px;
          height: 200px;
          top: -100px;
          right: 10%;
        `
      case 'bottom-left':
        return `
          width: 150px;
          height: 150px;
          bottom: -75px;
          left: 5%;
        `
      default:
        return ''
    }
  }}
`

const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)

  const subscribeNewsletter = async () => {
    if (!newsletterEmail) {
      message.warning('请输入邮箱地址')
      return
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      message.warning('请输入正确的邮箱格式')
      return
    }
    
    setSubscribing(true)
    
    try {
      // 模拟订阅请求
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      message.success('订阅成功！感谢您的关注。')
      setNewsletterEmail('')
    } catch (error) {
      message.error('订阅失败，请稍后重试。')
    } finally {
      setSubscribing(false)
    }
  }

  return (
    <StyledFooter>
      <FooterContent>
        {/* 主要内容区域 */}
        <FooterMain>
          <FooterSection>
            <FooterLogo>
              <div className="logo-icon">
                <SettingOutlined style={{ color: 'white', fontSize: '20px' }} />
              </div>
              <span className="logo-text">ReactTech</span>
            </FooterLogo>
            <CompanyDescription>
              ReactTech 是一家专注于前沿技术创新的科技公司，致力于为客户提供最优质的技术解决方案。
            </CompanyDescription>
            <SocialLinks>
              <a href="#" className="social-link" title="微信">
                <WechatOutlined style={{ fontSize: '20px' }} />
              </a>
              <a href="#" className="social-link" title="微博">
                <ShareAltOutlined style={{ fontSize: '20px' }} />
              </a>
              <a href="#" className="social-link" title="GitHub">
                <GithubOutlined style={{ fontSize: '20px' }} />
              </a>
              <a href="#" className="social-link" title="LinkedIn">
                <LinkedinOutlined style={{ fontSize: '20px' }} />
              </a>
            </SocialLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>服务</h3>
            <FooterLinks>
              <li><Link to="/services">AI 智能解决方案</Link></li>
              <li><Link to="/services">IoT 物联网平台</Link></li>
              <li><Link to="/services">大数据分析平台</Link></li>
              <li><Link to="/services">云原生解决方案</Link></li>
            </FooterLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>公司</h3>
            <FooterLinks>
              <li><Link to="/about">关于我们</Link></li>
              <li><Link to="/portfolio">作品集</Link></li>
              <li><Link to="/about">团队介绍</Link></li>
              <li><Link to="/about">发展历程</Link></li>
            </FooterLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>支持</h3>
            <FooterLinks>
              <li><Link to="/contact">联系我们</Link></li>
              <li><a href="#">技术文档</a></li>
              <li><a href="#">帮助中心</a></li>
              <li><a href="#">常见问题</a></li>
            </FooterLinks>
          </FooterSection>
          
          <FooterSection>
            <h3>订阅我们</h3>
            <p>获取最新的技术资讯和项目动态</p>
            <NewsletterForm>
              <Input.Group compact>
                <Input
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="输入您的邮箱地址"
                  size="large"
                  style={{ width: 'calc(100% - 80px)' }}
                />
                <Button 
                  type="primary" 
                  size="large"
                  loading={subscribing}
                  onClick={subscribeNewsletter}
                  style={{ width: '80px' }}
                >
                  订阅
                </Button>
              </Input.Group>
            </NewsletterForm>
          </FooterSection>
        </FooterMain>
        
        {/* 分割线 */}
        <FooterDivider />
        
        {/* 底部信息 */}
        <FooterBottom>
          <div className="footer-bottom-left">
            <p>&copy; 2024 ReactTech. 保留所有权利。</p>
          </div>
          <div className="footer-bottom-right">
            <a href="#" className="footer-link">隐私政策</a>
            <a href="#" className="footer-link">服务条款</a>
            <a href="#" className="footer-link">Cookie 政策</a>
          </div>
        </FooterBottom>
      </FooterContent>
      
      {/* 背景装饰 */}
      <BackgroundDecoration>
        <DecorationCircle
          $position="top-right"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <DecorationCircle
          $position="bottom-left"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </BackgroundDecoration>
    </StyledFooter>
  )
}

export default Footer
