import {Link} from 'react-router-dom'
import HistoryContext from '../../Context/RegisterContext'

import {
  MainDiv,
  BeforeRegsH1,
  BeforeRegsP,
  BeforeRegsBtn,
  BeforeRegsImg,
  AfterRegsImg,
  AfterRegH1,
  AfterRegP,
} from './styledComponent'
import NavBar from '../Navbar'

const Home = props => {
  const onClickRegister = () => {
    const {history} = props
    history.replace('/Register')
  }

  const renderBeforeRegisterdView = () => (
    <>
      <BeforeRegsH1>Welcome to Meetup</BeforeRegsH1>
      <BeforeRegsP>Please register for the topic</BeforeRegsP>
      <Link to="/register">
        <BeforeRegsBtn onClick={onClickRegister}>Register</BeforeRegsBtn>
      </Link>
      <BeforeRegsImg
        src="https://assets.ccbp.in/frontend/react-js/meetup/meetup-img.png"
        alt="meetup"
      />
    </>
  )
  const renderAfterRegisteredView = (name, topic) => (
    <>
      <AfterRegH1>{`Hello ${name}`}</AfterRegH1>
      <AfterRegP>{`Welcome to ${topic}`}</AfterRegP>
      <AfterRegsImg
        src="https://assets.ccbp.in/frontend/react-js/meetup/meetup-img.png"
        alt="meetup"
      />
    </>
  )
  return (
    <HistoryContext.Consumer>
      {value => {
        const {isRegister, name, topic} = value
        return (
          <>
            <NavBar />
            <MainDiv>
              {isRegister
                ? renderAfterRegisteredView(name, topic)
                : renderBeforeRegisterdView()}
            </MainDiv>
          </>
        )
      }}
    </HistoryContext.Consumer>
  )
}

export default Home
