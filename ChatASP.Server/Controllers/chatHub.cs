namespace ChatASP.Server.Controllers
{
    using.Microsoft.AspNetCore.SignalR;
    public class chatHub
    {
        public async Task SendMessage(string user, string message)
        {
            await Clients.All.SendAsync("ReceiveMessage", user, message);
        }
    }
}
