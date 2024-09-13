<script lang="ts" setup>

const jobProperties = ref(
    {
      title: "Title",
      value: "",
    }
);

const sourceProperties = ref([
  {
    type: 'select',
    title: 'Transport Type',
    values: [
      { label: 'Всі типи транспорту', value: 0 },
      { label: 'Легкові', value: 1 },
      { label: 'Мото', value: 2 },
      { label: 'Вантажівки', value: 3 },
      { label: 'Причепи', value: 4 },
      { label: 'Спецтехніка', value: 5 },
      { label: 'Сільгосптехніка', value: 6 },
      { label: 'Автобуси', value: 7 },
      { label: 'Водний транспорт', value: 8 },
      { label: 'Повітряний транспорт', value: 9 },
      { label: 'Автобудинки', value: 10 }
    ],
  },
  {
    type: 'select',
    title: 'Year from',
    values: [
      {label: 'Всі', value: 0},
      {label: 2024, value: 2024},
      {label: 2023, value: 2023},
      {label: 2022, value: 2022},
      {label: 2021, value: 2021},
      {label: 2020, value: 2020},
      {label: 2019, value: 2019},
      {label: 2018, value: 2018},
      {label: 2017, value: 2017},
      {label: 2016, value: 2016},
      {label: 2015, value: 2015},
      {label: 2014, value: 2014},
      {label: 2013, value: 2013},
      {label: 2012, value: 2012},
      {label: 2011, value: 2011},
      {label: 2010, value: 2010},
      {label: 2009, value: 2009},
      {label: 2008, value: 2008},
      {label: 2007, value: 2007},
      {label: 2006, value: 2006},
      {label: 2005, value: 2005},
      {label: 2004, value: 2004},
      {label: 2003, value: 2003},
      {label: 2002, value: 2002},
      {label: 2001, value: 2001},
      {label: 2000, value: 2000},
      {label: 1999, value: 1999},
      {label: 1998, value: 1998},
      {label: 1997, value: 1997},
      {label: 1996, value: 1996},
      {label: 1995, value: 1995},
      {label: 1994, value: 1994},
      {label: 1993, value: 1993},
      {label: 1992, value: 1992},
      {label: 1991, value: 1991},
      {label: 1990, value: 1990},
      {label: 1989, value: 1989},
      {label: 1988, value: 1988},
      {label: 1987, value: 1987},
      {label: 1986, value: 1986},
      {label: 1985, value: 1985},
      {label: 1984, value: 1984},
      {label: 1983, value: 1983},
      {label: 1982, value: 1982},
      {label: 1981, value: 1981},
      {label: 1980, value: 1980},
      {label: 1979, value: 1979},
      {label: 1978, value: 1978},
      {label: 1977, value: 1977},
      {label: 1976, value: 1976},
      {label: 1975, value: 1975},
      {label: 1974, value: 1974},
      {label: 1973, value: 1973},
      {label: 1972, value: 1972},
      {label: 1971, value: 1971},
      {label: 1970, value: 1970}
    ]
  },
  {
    type: 'select',
    title: 'Year to',
    values: [
      {label: 'Всі', value: 0},
      {label: 2024, value: 2024},
      {label: 2023, value: 2023},
      {label: 2022, value: 2022},
      {label: 2021, value: 2021},
      {label: 2020, value: 2020},
      {label: 2019, value: 2019},
      {label: 2018, value: 2018},
      {label: 2017, value: 2017},
      {label: 2016, value: 2016},
      {label: 2015, value: 2015},
      {label: 2014, value: 2014},
      {label: 2013, value: 2013},
      {label: 2012, value: 2012},
      {label: 2011, value: 2011},
      {label: 2010, value: 2010},
      {label: 2009, value: 2009},
      {label: 2008, value: 2008},
      {label: 2007, value: 2007},
      {label: 2006, value: 2006},
      {label: 2005, value: 2005},
      {label: 2004, value: 2004},
      {label: 2003, value: 2003},
      {label: 2002, value: 2002},
      {label: 2001, value: 2001},
      {label: 2000, value: 2000},
      {label: 1999, value: 1999},
      {label: 1998, value: 1998},
      {label: 1997, value: 1997},
      {label: 1996, value: 1996},
      {label: 1995, value: 1995},
      {label: 1994, value: 1994},
      {label: 1993, value: 1993},
      {label: 1992, value: 1992},
      {label: 1991, value: 1991},
      {label: 1990, value: 1990},
      {label: 1989, value: 1989},
      {label: 1988, value: 1988},
      {label: 1987, value: 1987},
      {label: 1986, value: 1986},
      {label: 1985, value: 1985},
      {label: 1984, value: 1984},
      {label: 1983, value: 1983},
      {label: 1982, value: 1982},
      {label: 1981, value: 1981},
      {label: 1980, value: 1980},
      {label: 1979, value: 1979},
      {label: 1978, value: 1978},
      {label: 1977, value: 1977},
      {label: 1976, value: 1976},
      {label: 1975, value: 1975},
      {label: 1974, value: 1974},
      {label: 1973, value: 1973},
      {label: 1972, value: 1972},
      {label: 1971, value: 1971},
      {label: 1970, value: 1970}
    ]
  },
  {
    type: 'select',
    title: 'Sort by',
    values: [
      {label: 'Звичайне', value: ""},
      {label: "Від дешевих до дорогих", value: "price.asc"},
      {label: "Від дорогих до дешевих", value: "price.desc"},
      {label: "Дата додавання", value: "dates.created.desc"},
      {label: "Рік випуску, за зростанням", value: "year.asc"},
      {label: "Рік випуску, за спаданням", value: "year.desc"},
      {label: "Пробіг, за зростанням", value: "mileage.asc"},
      {label: "Пробіг, за спаданням", value: "mileage.desc"},
    ]
  },
  {
    type: 'select',
    title: 'Period',
    values: [
      {label: 'Всі', value: 0},
      {label: 'За годину', value: 1},
      {label: 'За 3 години', value: 8},
      {label: 'За 6 годин', value: 9},
      {label: 'За 12 годин', value: 14},
      {label: 'За сьогодні', value: 2},
      {label: 'За добу', value: 11},
      {label: 'За 2 дні', value: 10},
      {label: 'За 3 дні', value: 3},
      {label: 'За тиждень', value: 4},
      {label: 'За місяць', value: 5},
      {label: 'За 3 місяці', value: 6},
    ]
  },
  {
    type: 'select',
    title: 'Actuality',
    values: [
      {label: 'Всі', value: 'all'},
      {label: 'Приховати продані', value: 'not'},
      {label: 'Тільки продані', value: 'only'},
    ]
  },
  {
    type: 'select',
    title: 'Pagination',
    values: [
      {label: 'По 10', value: 10},
      {label: 'По 20', value: 20},
      {label: 'По 30', value: 30},
      {label: 'По 50', value: 50},
      {label: 'По 100', value: 100},
    ]
  },
  {
    type: 'select',
    title: 'Seller',
    values: [
      {label: 'Всі', value: 0},
      {label: 'Приватна особа', value: 1},
      {label: 'Компанія', value: 2},
    ]
  }
]);
</script>

<template>
  <div class="full-width job-add-page q-px-md q-py-md">
    <div class="job-properties">
      <div class="job-property d-flex column">
        <span class="q-pb-sm">{{ jobProperties.title }}</span>
        <input type="text" v-model="jobProperties.value" class="q-py-sm q-px-md"/>
      </div>
    </div>
    <h3>Source settings</h3>
    <div class="source-properties row">
      <div class="source-property column text-center" v-for="sourceProperty of sourceProperties">
        <span class="q-pb-sm">{{ sourceProperty.title }}</span>
        <select v-if="sourceProperty.type === 'select'" class="q-py-sm q-px-md text-center">
          <option v-for="sourcePropertyOptionValue in sourceProperty.values"
                  :value="sourcePropertyOptionValue.value"
                  :key="sourcePropertyOptionValue.value">
            {{ sourcePropertyOptionValue.label }}
          </option>
        </select>
      </div>
    </div>
<!--    <h3>Destination settings</h3>-->
<!--    <div class="destination-properties row">-->
<!--      <div class="destination-property column text-center">-->
<!--      </div>-->
<!--    </div>-->
  </div>
</template>

<style lang="sass">
.job-add-page
  font-weight: bold

  h3
    font-size: 16px
    line-height: unset
    font-weight: bold

  input[type="text"], select
    border-radius: 6px
    background: #2c2c2c
    border: solid 1px #414141
    color: white
    appearance: none
    -webkit-appearance: none
    -moz-appearance: none

    &:focus
      outline: none

  .job-properties
    .job-property
      max-width: 400px

  .source-properties
    gap: 16px

    .source-property
      max-width: 220px

</style>
