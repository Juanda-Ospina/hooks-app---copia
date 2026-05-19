import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { HooksApp } from './HooksApp'
import './index.css'
import { TrafficLight } from './useState/TrafficLight'
import { TrafficLightWithEffect } from './useEffect/TrafficLightWithEffect'
import { TrafficLightWithHook } from './useEffect/TrafficLightWithHook'
import { TasksApp } from './useReducer/TaskApp'
import { TasksAppWithReducer } from './useReducer/TaskAppWithReducer'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <HooksApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    <TasksAppWithReducer />
  </StrictMode>,
)
