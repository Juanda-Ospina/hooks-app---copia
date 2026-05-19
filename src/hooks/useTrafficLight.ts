import { useEffect, useState } from "react";

const colors = {
    red: 'bg-red-500 animate-pulse',
    yellow : 'bg-yellow-500 animate-pulse',
    green : 'bg-green-500 animate-pulse'
}

type TrafficLightColor = keyof typeof colors;

export const useTrafficLight = () => {
    const [ligth, setLigth] = useState<TrafficLightColor>('red');
    const [countdown, setCountdown] = useState(5)

    //Efecto para el manero del contador
    useEffect(() => {
    if(countdown === 0) return;
    const intervalId = setInterval(() => {
        setCountdown(prev => prev - 1)
    },1000);

    return () => {
        clearInterval(intervalId);
    }
    },[countdown])

    //Efecto para el cambio de color
    useEffect(() => {
    if(countdown > 0) return;


    if(ligth === 'red'){
        setCountdown(5);
        setLigth('green')
    }

    if(ligth === 'yellow'){
        setCountdown(10);
        setLigth('red')
    }

    if(ligth === 'green'){
        setCountdown(3);
        setLigth('yellow')
    }

    },[countdown,ligth])

  return {
    //Props
    countdown,

    //Computed
    percentage: (countdown/5)*100,
    redLight: ligth === 'red' ? colors.red : 'bg-gray-500',
    yellowLight: ligth === 'yellow' ? colors.yellow : 'bg-gray-500',
    greenLight: ligth === 'green' ? colors.green : 'bg-gray-500',

    //Methods
  }
}
