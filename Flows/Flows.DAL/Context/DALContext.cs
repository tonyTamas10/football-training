using Flows.DAL.Repositories;

namespace Flows.DAL.Context
{
    public class DALContext : IDisposable
    {
        #region Members
        private Lazy<DatabaseContext> _databaseContext;

        private Lazy<UsersDAL> _usersDAL;
        private Lazy<TrainingsDAL> _trainingsDAL;
        private Lazy<PlayersDAL> _playersDAL;
        private Lazy<PlayerTrainingResultsDAL> _playerTrainingResultsDAL;
        #endregion Members

        #region Constructor
        public DALContext()
        {
            _databaseContext = new Lazy<DatabaseContext>(() => new DatabaseContext());
            _usersDAL = new Lazy<UsersDAL>(() => new UsersDAL(_databaseContext.Value));
            _trainingsDAL = new Lazy<TrainingsDAL>(() => new TrainingsDAL(_databaseContext.Value));
            _playersDAL = new Lazy<PlayersDAL>(() => new PlayersDAL(_databaseContext.Value));
            _playerTrainingResultsDAL = new Lazy<PlayerTrainingResultsDAL>(() => new PlayerTrainingResultsDAL(_databaseContext.Value));
        }
        #endregion Constructor

        #region Properties
        public DatabaseContext DatabaseContext => _databaseContext.Value;
        public UsersDAL UsersDAL => _usersDAL.Value;
        public TrainingsDAL TrainingsDAL => _trainingsDAL.Value;
        public PlayersDAL PlayersDAL => _playersDAL.Value;
        public PlayerTrainingResultsDAL PlayerTrainingResultsDAL => _playerTrainingResultsDAL.Value;
        #endregion Properties

        #region Methods
        private void Dispose(bool shouldDispose)
        {
            if (!shouldDispose)
            {
                return;
            }

            if (_databaseContext.IsValueCreated)
            {
                _databaseContext = null;
            }

            if (_usersDAL.IsValueCreated)
            {
                _usersDAL = null;
            }

            if (_trainingsDAL.IsValueCreated)
            {
                _trainingsDAL = null;
            }

            if (_playersDAL.IsValueCreated)
            {
                _playersDAL = null;
            }

            if (_playerTrainingResultsDAL.IsValueCreated)
            {
                _playerTrainingResultsDAL = null;
            }
        }
        #endregion Methods

        #region IDisposable Implementation
        public void Dispose()
        {
            Dispose(true);
            GC.SuppressFinalize(this);
        }
        #endregion IDisposable Implementation

        #region Destructor
        ~DALContext() => Dispose(false);
        #endregion Destructor
    }
}