import React, { useState, useEffect } from 'react'
import { Layout, Button, Menu, Drawer } from 'antd'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  HomeOutlined, 
  InfoCircleOutlined, 
  SettingOutlined, 
  PictureOutlined, 
  MessageOutlined,
  MenuOutlined,
  CloseOutlined
} from '@ant-design/icons'
import { motion, AnimatePresence } from 'framer-motion'
import styled from 'styled-components'

const { Header: AntHeader } = Layout

const StyledHeader = styled(AntHeader)<{ $isScrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: ${props => props.$isScrolled 
    ? 'rgba(255, 255, 255, 0.98)' 
    : 'rgba(255, 255, 255, 0.95)'};
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  box-shadow: ${props => props.$isScrolled 
    ? '0 4px 20px rgba(0, 0, 0, 0.1)' 
    : 'none'};
`

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
  
  @media (max-width: 768px) {
    padding: 0 15px;
    height: 70px;
  }
`

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: #1a1a2e;
  
  &:hover {
    color: #667eea;
  }
`

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  
  @media (max-width: 768px) {
    width: 32px;
    height: 32px;
  }
`

const LogoText = styled.span`
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 20px;
  }
`

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 32px;
  
  @media (max-width: 1024px) {
    display: none;
  }
`

const NavLink = styled(Link)<{ $isActive: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
  color: ${props => props.$isActive ? '#667eea' : '#1a1a2e'};
  background: ${props => props.$isActive ? 'rgba(102, 126, 234, 0.1)' : 'transparent'};
  
  &:hover {
    color: #667eea;
    background: rgba(102, 126, 234, 0.1);
  }
  
  ${props => props.$isActive && `
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 50%;
      transform: translateX(-50%);
      width: 20px;
      height: 2px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 1px;
    }
  `}
`

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

const MobileMenuButton = styled(Button)`
  display: none;
  
  @media (max-width: 1024px) {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: none;
    background: transparent;
    
    &:hover {
      background: rgba(102, 126, 234, 0.1);
    }
  }
`

const StyledDrawer = styled(Drawer)`
  .ant-drawer-body {
    padding: 0;
  }
`

const MobileMenu = styled.div`
  padding: 24px 0;
`

const MobileNavLink = styled(Link)<{ $isActive: boolean }>`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 24px;
  font-weight: 500;
  transition: all 0.3s ease;
  color: ${props => props.$isActive ? '#667eea' : '#1a1a2e'};
  background: ${props => props.$isActive ? 'rgba(102, 126, 234, 0.1)' : 'transparent'};
  border-bottom: 1px solid rgba(102, 126, 234, 0.1);
  
  &:hover {
    background: rgba(102, 126, 234, 0.05);
    color: #667eea;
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

const DecorationCircle = styled.div<{ $delay: number }>`
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, #f093fb 0%, #667eea 100%);
  opacity: 0.1;
  animation: float 6s ease-in-out infinite;
  animation-delay: ${props => props.$delay}s;
  
  &:nth-child(1) {
    width: 100px;
    height: 100px;
    top: -50px;
    right: 10%;
  }
  
  &:nth-child(2) {
    width: 60px;
    height: 60px;
    top: 20px;
    left: 5%;
  }
  
  &:nth-child(3) {
    width: 40px;
    height: 40px;
    top: 60px;
    right: 20%;
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-20px);
    }
  }
`

const navItems = [
  { name: '首页', path: '/', icon: HomeOutlined },
  { name: '关于我们', path: '/about', icon: InfoCircleOutlined },
  { name: '服务', path: '/services', icon: SettingOutlined },
  { name: '作品集', path: '/portfolio', icon: PictureOutlined },
  { name: '联系我们', path: '/contact', icon: MessageOutlined }
]

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleContactClick = () => {
    if (location.pathname !== '/contact') {
      navigate('/contact')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <StyledHeader $isScrolled={isScrolled}>
      <HeaderContent>
        <Logo to="/">
          <LogoIcon>
            <SettingOutlined style={{ color: 'white', fontSize: '20px' }} />
          </LogoIcon>
          <LogoText>ReactTech</LogoText>
        </Logo>

        <DesktopNav>
          {navItems.map((item) => {
            const IconComponent = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                $isActive={location.pathname === item.path}
              >
                <IconComponent />
                {item.name}
              </NavLink>
            )
          })}
        </DesktopNav>

        <HeaderActions>
          <Button 
            type="primary" 
            size="large"
            onClick={handleContactClick}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 600
            }}
            className="hidden md:block"
          >
            联系我们
          </Button>
          
          <MobileMenuButton onClick={toggleMobileMenu}>
            <MenuOutlined />
          </MobileMenuButton>
        </HeaderActions>
      </HeaderContent>

      <StyledDrawer
        title={null}
        placement="right"
        onClose={closeMobileMenu}
        open={isMobileMenuOpen}
        width={280}
        closeIcon={<CloseOutlined />}
      >
        <MobileMenu>
          {navItems.map((item) => {
            const IconComponent = item.icon
            return (
              <MobileNavLink
                key={item.path}
                to={item.path}
                $isActive={location.pathname === item.path}
                onClick={closeMobileMenu}
              >
                <IconComponent style={{ fontSize: '20px' }} />
                {item.name}
              </MobileNavLink>
            )
          })}
        </MobileMenu>
      </StyledDrawer>

      <BackgroundDecoration>
        <DecorationCircle $delay={0} />
        <DecorationCircle $delay={2} />
        <DecorationCircle $delay={4} />
      </BackgroundDecoration>
    </StyledHeader>
  )
}

export default Header
