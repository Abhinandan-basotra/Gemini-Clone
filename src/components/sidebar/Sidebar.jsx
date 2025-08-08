import React, { useContext } from 'react'
import './sidebar.css'
import { assets } from '../../assets/assets.jsx'
import { useState } from 'react'
import { Context } from '../../context/Context.jsx'

const Sidebar = () => {

    const [extended, setExtended] = useState(false);
    const {onSent, previousPrompt, setRecentPrompt, newChat} = useContext(Context)


    const loadPrompt = async (prompt) => {
        setRecentPrompt(prompt)
        await onSent(prompt)
    }


    return (
        <div className='sidebar'>
            <div className='top'>
                <img onClick={()=> setExtended(prev=>!prev)} src={assets.menu_icon} alt='' className='menu' />
                <div onClick={() => newChat()} className='new-chat'>
                    <img src={assets.plus_icon} />
                    {extended ? <p>New Chat</p> : null}
                </div>
                {extended ?
                    <div className='recent'>
                        <p className='recent-title'>Recent</p>
                        {previousPrompt.map((item, index)=> {
                            return (
                                <div onClick={()=>loadPrompt(item)} className='recent-entery'>
                                    <img src={assets.message_icon} />
                                    <p>{item.slice(0, 18)}...</p>
                                </div>
                            )
                        })}
                    </div>

                    : null}
            </div>
            <div className='bottom'>
                <div className='bottom-item recent-entery'>
                    <img src={assets.question_icon} />
                    {extended ? <p>Help</p>: null}
                </div>
                <div className='bottom-item recent-entery'>
                    <img src={assets.history_icon} />
                    {extended ? <p>Activity</p> : null}
                </div>
                <div className='bottom-item recent-entery'>
                    <img src={assets.setting_icon} />
                    {extended ? <p>settings</p> : null}
                </div>
            </div>
        </div>
    )
}

export default Sidebar