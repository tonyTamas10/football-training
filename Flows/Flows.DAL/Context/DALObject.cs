namespace Flows.DAL.Context
{
    public class DALObject
    {
        #region Members
        protected DatabaseContext DatabaseContext;
        #endregion Members

        #region Constructor
        public DALObject(DatabaseContext dbContext)
        {
            this.DatabaseContext = dbContext;
        }
        #endregion Constructor
    }
}