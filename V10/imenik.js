const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Imenik = sequelize.define(
    "Imenik",
    {
        id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      
      ime_i_prezime: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      adresa: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      broj_telefona: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
          // format: 061/123-456 (kao u lab primjeru regex validacije) :contentReference[oaicite:6]{index=6}
          is: {
            args: [/[0-9]{3}\/[0-9]{3}\-[0-9]{3}/],
            msg: "Nije pravilan format broja telefona (npr. 061/123-456)",
          },
        },
      },
    },
    {
      tableName: "imenik", // da se tabela zove tačno imenik (ne 'Imeniks')
      timestamps: false,   // da ne pravi createdAt/updatedAt
    }
  );

  return Imenik;
};
