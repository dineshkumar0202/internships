import React, { useState } from 'react'
import MoodInput from '@/components/moodinput'
import MoodOutput from '@/components/moodoutput';


const Home = () => {


    const [mood,setMood] = useState('');
    const[subject, setSubject] = useState('');
    const[footer, setFooter] = useState('');
    const[generate, setGenerater] = useState(false);

    const handleGenerate = () => {
        const lowerMood = mood.toLowerCase();

        if(lowerMood.includes('happy')){
              setSubject('Feeling Great Today !');
              setFooter('Stay awsome');
        }else if (lowerMood.includes('sad')){
              setSubject('Just another tough day...');
              setFooter('Sending hugs');
        }
        else if (lowerMood.includes('angry')){
              setSubject('Need to cool of...');
              setFooter('Deep breaths');
        }
        else{
            setSubject('Mood Update');
            setFooter('Catch you later');
        }

        setGenerater(true)
    }

    const handleReset = () => {
        setMood('');
        setSubject('');
        setFooter('');
        setGenerater(false)
    }

  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
        <h2 className='text-2xl font-bold text-gray-800'>MoodMail Generater</h2>

        
        {!generate ?(
            <MoodInput mood={mood} setMood={setMood} onGenerate={handleGenerate} disabled={generate} />
        ):(<MoodOutput subject={subject} footer={footer} onReset={handleReset}/>)}

        

    </div>
  )
}

export default Home;