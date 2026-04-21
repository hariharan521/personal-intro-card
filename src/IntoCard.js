function IntoCard(){
    const person = {
        name:"Hariharan",
        role:"React Developer",
        bio: "Passionate about building clean UI. Love coding and cricket",
        location:"Chennai,Tamil Nadu",
        photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hari"
 
    }

    return (
        <div style={{backgroundColor:'white',borderRadius:'16px' , padding: '2rem' ,width: '320px' , textAlign : 'center' ,  boxShadow:'0 4px 20px rgba(0,0,0,0.1'}}>
            <img src={person.photo} alt="Profile" style={{width: '100px',height:'100px',borderRadius:'50%',marginBottom: '1rem' , backgroundColor: '#e8f4fd' }}/>
            <h2 style={
                {fontSize:'22px' , marginBottom: '4px'}
            }>{person.name}</h2>

            
<p style={{color:'#6366f1', fontWeight: '500' , marginBottom: '12px'}}>
{person.role}
</p><p style={{ color: '#555', fontSize: '14px', 
                  lineHeight: '1.6', marginBottom: '12px' }}>
        {person.bio}
      </p>
      <p style={{ color: '#888', fontSize: '13px' }}>
        📍 {person.location}
      </p>

        </div>
    )
}
export default IntoCard;