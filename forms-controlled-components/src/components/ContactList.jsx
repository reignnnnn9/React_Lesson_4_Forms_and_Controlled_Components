import React from 'react'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

const ContactList = ({contacts}) => {
  return (
    <List sx={{ width: '100%', maxWidth: 360, bgcolor: 
    'background.paper' }}>
        <h1>Contacts</h1>
        {contacts.map((contact, idx)=>(
            <div key={idx}>
            <ListItem alignItems="flex-start">
            <ListItemAvatar>
            <Avatar alt={contact.name} src="/static/images/avatar/1.jpg" />
            </ListItemAvatar>
            <ListItemText
            primary={contact.name}
            secondary={
                <React.Fragment>
                <Typography
                    sx={{ color: 'text.primary', display: 'inline' }}
                >
                {contact.phone}
                </Typography>
                - {contact.email}
                </React.Fragment>
            }
            />
            </ListItem>
            <Divider variant="inset" component="li" />
            </div>
        ))}
    </List>
  )
}

export default ContactList