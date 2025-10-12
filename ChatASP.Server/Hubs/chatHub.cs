namespace ChatASP.Server.Hubs
{
    using Microsoft.AspNetCore.SignalR;
    public class chatHub : Hub
    {
        public async Task SendMessage(string user, string message)
        {
            await Clients.All.SendAsync("ReceiveMessage", user, message);
        }
    }
}
