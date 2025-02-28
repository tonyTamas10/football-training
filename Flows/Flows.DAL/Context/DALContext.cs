using Flows.DAL.Repositories;

namespace Flows.DAL.Context
{
    public class DALContext : IDisposable
    {
        #region Members
        private Lazy<DatabaseContext> _databaseContext;
        private Lazy<ProjectsDAL> _projectsDAL;
        private Lazy<UsersDAL> _usersDAL;
        private Lazy<FieldsDAL> _fieldsDAL;
        private Lazy<StageFieldValuesDAL> _stageFieldValuesDAL;
        private Lazy<StagesDAL> _stagesDAL;
        #endregion Members

        #region Constructor
        public DALContext()
        {
            _databaseContext = new Lazy<DatabaseContext>(() => new DatabaseContext());
            _projectsDAL = new Lazy<ProjectsDAL>(() => new ProjectsDAL(_databaseContext.Value));
            _usersDAL = new Lazy<UsersDAL>(() => new UsersDAL(_databaseContext.Value));
            _stageFieldValuesDAL = new Lazy<StageFieldValuesDAL>(() => new StageFieldValuesDAL(_databaseContext.Value));
            _stagesDAL = new Lazy<StagesDAL>(() => new StagesDAL(_databaseContext.Value));
            _fieldsDAL = new Lazy<FieldsDAL>(() => new FieldsDAL(_databaseContext.Value));
        }
        #endregion Constructor

        #region Properties
        public DatabaseContext DatabaseContext => _databaseContext.Value;

        public ProjectsDAL ProjectsDAL => _projectsDAL.Value;

        public UsersDAL UsersDAL => _usersDAL.Value;

        public StageFieldValuesDAL StageFieldValuesDAL => _stageFieldValuesDAL.Value;

        public StagesDAL StagesDAL => _stagesDAL.Value;

        public FieldsDAL FieldsDAL => _fieldsDAL.Value;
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

            if (_stageFieldValuesDAL.IsValueCreated)
            {
                _stageFieldValuesDAL = null;
            }

            if (_usersDAL.IsValueCreated)
            {
                _usersDAL = null;
            }

            if (_stagesDAL.IsValueCreated)
            {
                _stagesDAL = null;
            }

            if (_fieldsDAL.IsValueCreated)
            {
                _fieldsDAL = null;
            }

            if (_projectsDAL.IsValueCreated)
            {
                _projectsDAL = null;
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